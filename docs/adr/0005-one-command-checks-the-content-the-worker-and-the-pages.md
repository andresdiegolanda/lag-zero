# 0005. One command checks the content, the Worker and the pages

- Status: accepted
- Date: 2026-12-04

## Context

The method asks for one Python program that runs every check, and GitHub runs it again after every push. A push to `main` is also a deployment ([0001](0001-a-static-site-served-by-a-cloudflare-worker.md)). The working copy was checked with scripts that are not in this repository yet.

## Decision

One Python program, `tools/verify.py`, is the one command once the system exists, as the method asks. It runs, in this order:

1. The checker of the repository, `tools/check.py`.
2. The content checks: every question, case, form, note and exercise has its two languages, no question is repeated, and every answer points to an option that exists.
3. The tests of the Worker, with `node --test`: a request with a valid token, one with none, one signed by another key and one for another audience.
4. The check of the deployment configuration: the assets pass through the Worker, and the three Access values have the right shape.
5. The browser tests: every page opens in both languages with no error, and each exam form gives a full score when every answer is right.

Where Node.js or a browser is missing, the command fails and says what is missing. Before a version, it is run from a new clone on a second machine, as `onboarding/how-we-work.md` asks.

## Reasons

- The checks of steps 2 and 5 exist for the working copy, and they found real defects before publication: two pages wider than a phone screen, and a view that showed a list as text [PROVEN: the browser tests of the working copy, 2026-12-04].
- The sibling site runs its build and its account tests before every deployment [PROVEN: `docs/ACCOUNTS-VALIDATION.md` of https://github.com/andresdiegolanda/junior-cycle-higher-maths, 2026-12-04].
- A deployment that follows every push needs its checks before the push [INFERRED: from record 0001, where a push to `main` deploys].

## Rejected alternatives

- **Checking by eye.** It does not repeat.
- **A shell script as the one command.** The method forbids it: with Windows line endings it can end well without having checked anything.
- **Leaving the browser tests out of the one command.** They are the ones that found the defects.

## Costs

- Node.js and a browser become requirements to run every check. Python alone runs the first step: the content is in JavaScript files, and reading them needs Node.js.
- The command takes longer than the checker of the repository alone.

## What would reverse it

The browser tests fail for reasons that are not defects, often enough to be ignored.
