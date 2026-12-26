# Map

What is in each folder of the repository.

| Where | What |
|---|---|
| `README.md` | What the project is, and its rules |
| `AGENTS.md` | The instructions for an AI assistant, and which page each role reads next. The same text is pasted where an assistant reads its instructions at the start of every session |
| `onboarding/` | What a new session reads, in the order of its `README.md` |
| `BACKLOG.md` | Everything pending, in cards with their owner. Its note is the state of the project |
| `CHANGELOG.md` | What changed, with the link to the reason |
| `docs/adr/` | The decision records and their index |
| `docs/` | Design, contracts, measurements and "how it was made" pages, as they are written. `docs/deployment.md` says what is set in Cloudflare, and `docs/how-to-write-spring-content.md` is the guide for whoever writes the content of Spring |
| `site/` | The site: static pages and their content. `site/index.html` is the main page. Its contract is `docs/site-contract.md` |
| `site/engine/` | What every course shares: the scripts and the styles that are not content |
| `site/kafka/`, `site/spring/` | One folder for each course, with its page, its content and its `course.js`, which says what the course is and how much it has. In Spring it also has the plan of the bank and of the two forms, whose files are in `site/spring/data/`, one pair for each part |
| `worker/` | The Worker that serves `site/` only to a request that Access let through. Its contract is `docs/worker-contract.md` |
| `tests/` | The tests that the one command runs. `tests/content/` holds the tests of the content checks, and `tests/worker/` the tests of the Worker |
| `wrangler.jsonc` | The deployment configuration of the Worker, with its three values |
| `package.json`, `package-lock.json` | The two packages of the project and their exact versions |
| `tools/` | `verify.py`, the one command that is run before every push; `check.py`, the checker of the repository; `content-check.mjs`, the content checks; `deploy-check.mjs`, the check of the deployment configuration; `anim-look.mjs`, which measures the animations by hand; and `README.md`, which says what each one checks |
| `reviews/` | The reports of the review of every week, and their index, with what the owner decided on each finding |
| `.github/workflows/` | The workflow that makes GitHub run the one command after every push |
| `obsolete/` | What is no longer used, with its index |
| `tmp/` | What is temporary in each session. It is not versioned |
