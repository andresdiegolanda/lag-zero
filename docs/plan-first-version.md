# Plan of the first version

The first version is what `onboarding/project.md` lists under "What goes into the first version". It is cut into five slices. Each one works from end to end, shows something at its end and has its check. Each one is a card of the backlog.

The decisions it rests on are the records 0001 to 0005 in `docs/adr/`. This page adds no decision.

```mermaid
flowchart LR
    S1[1. The site<br/>from a clone] --> S2[2. The Worker<br/>and its tests]
    S2 --> S4[4. Deployed,<br/>with a PIN]
    S4 --> S5[5. Opened where<br/>it is needed]
    S2 --> S3[3. Browser tests<br/>in the one command]
```

## The slices

| Slice | Card | What it adds | What is shown at the end | How it is checked |
|---|---|---|---|---|
| 1. The site from a clone | T06 | `site/`, with the pages, the content and the laboratory kit as a download. The content checks in the one command | `site/index.html` opens from a new clone, in both languages | The one command counts the content against `onboarding/project.md` and fails when a language is missing |
| 2. The Worker and its tests | T07 | `worker/`, `wrangler.jsonc` and `package.json`. The tests of the Worker and the check of the configuration in the one command | A request with a valid token gets a page, and any other gets no file | `node --test`, with the four requests of record 0005 |
| 3. Browser tests in the one command | T08 | The browser tests, and Node.js and a browser in the workflow of GitHub | The one command opens every page in both languages and answers both exam forms | The one command, on the machine of the session and on GitHub |
| 4. Deployed, with a PIN | T09 | The Worker in Cloudflare, connected to this repository. The Access application, its policy and its audience tag in the configuration | The owner signs in at the address with a PIN | A push to `main` deploys, and an address that is not on the policy gets no entry |
| 5. Opened where it is needed | T10 | Nothing new | The owner opens the site from the corporate network and from a phone | The second measure of `onboarding/project.md`, by the owner |

## The order

- Slice 1 comes first because every other one needs the pages.
- Slice 2 comes before any deployment: record 0002 wants the site closed from its first request.
- Slice 4 comes before slice 3. The plan had them the other way round, and the owner changed the order on 2026-12-05: the site is needed from the corporate network, and the Worker gives no file without a valid token. The cost is known: a push to `main` deploys once the Worker is connected (record 0001), and until slice 3 is done the one command does not open the pages. On 2026-12-05 the browser tests were run by hand against `site/`, and they passed ([how-t06-was-made.md](how-t06-was-made.md)).
- Slice 5 is the owner's, because it needs the corporate network.

## After the first version

- The version is marked with an annotated tag, after the one command passes from a new clone on a second machine (`onboarding/how-we-work.md`).
- T11 brings the casebook and the bank to one Kafka version (record 0003).
- The third measure of `onboarding/project.md`, the two exam forms taken by the owner, is not a card. It is the use of the course.
