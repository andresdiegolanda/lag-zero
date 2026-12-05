# 0004. Progress and time stay in the browser

- Status: proposed
- Date: 2026-12-04

## Context

The site records what the reader has mastered and how long the reader studies. The sibling site keeps accounts and activity in a D1 database. This course has one reader in its first version, who studies from a work machine and from personal devices.

## Decision

- Progress and time metrics are kept in the `localStorage` of the browser, under the keys `lagzero.v1` and `lagzero.time.v1`.
- The page shows the progress as text, to carry it to another browser by hand.
- The first version has no database and no account.

## Reasons

- It works in the working copy [PROVEN: the browser tests of the working copy passed with both keys, 2026-12-04].
- A store on a server needs accounts, a schema, a retention rule and their tests. In the sibling site that is five modules of the Worker, a migration and a daily task [PROVEN: the folders `worker/` and `migrations/` and the file `wrangler.jsonc` of https://github.com/andresdiegolanda/junior-cycle-higher-maths, 2026-12-04].
- The first version moves what exists and adds no component [INFERRED: from `onboarding/project.md`, "What stays out"].

## Rejected alternatives

- **A D1 database with accounts, as in the sibling site.** It is the right answer when progress has to follow the reader from one machine to another with no step by hand. It is left for a later record, with its own tests.

## Costs

- Progress does not follow the reader. The work machine and the phone each keep their own count, unless the text backup is carried by hand.
- Clearing the data of the browser erases it.

## What would reverse it

The owner studies from two machines often enough for the backup by hand to get in the way.
