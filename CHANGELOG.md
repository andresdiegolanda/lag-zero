# CHANGELOG

Each entry says what changed, where, and links to the document that holds the reason. The newest go first.

## 2026-12-26

- The links of the Spring course to Prumathe show the titles of its version 1.1.0, which says property, profile, propagation and auto-configuration in its Spanish too (`site/spring/data/prumathe.js`).
- The right option no longer shows by its length. Picking always the longest one got 76% of the single choice questions of the Kafka bank, 68% and 69% of forms A and B and 70% of the check questions; now it gets between 6% and 28%. The wrong options are written again as mistakes that people make, 17 options of the Spring course are shorter, the check questions of the casebook come out shuffled, and the content checks fail when it happens again (`tools/content-check.mjs`, [docs/site-contract.md](docs/site-contract.md), T27).
- Three questions of Kafka are other ones: the first step against a growing lag asks for the cause before adding consumers, the one about `linger.ms` says what the traffic is like, and one question of form A is new (T27).
- A question is mastered with two right answers in a row on two different days, and one with a tip does not count for it. The page recommends booking the exam only by the first attempts at forms A and B, on different days, with 85% or more in each ([docs/site-contract.md](docs/site-contract.md), T27).
- The content of the Spring course is whole: 150 questions in the bank, two practice exams of 60 and 50 flashcards, each one with its explanation in both languages, its scene of Prumathe, its animation and its sources (`site/spring/data/`, T17 to T24). The course stays in preparation until the owner decides on records 0008 and 0009 (T26), and its pages say so.
- The Spring content is reviewed. Two questions and one explanation said something false and are corrected. 105 of the 270 questions were written again at least once, most of them because the bank, the forms and the flashcards gave each other's answers away. What was found, what was left and what was not checked is in [reviews/2026-12-26.md](reviews/2026-12-26.md).
- The guide for the Spring content asks for another fact, and not only another situation, between the bank, the two forms and the flashcards, and says how to avoid repeats when several write at once ([docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)). It needs no record: [0007](docs/adr/0007-the-content-the-project-takes-for-spring.md) already keeps the forms apart from the bank, and the guide did not follow it. Its examples are questions that the course has now.
- The tests of the content checks no longer depend on the words or on the number of the questions (`tests/content/content-check.test.mjs`).
- The content checks accept the pages of Tomcat as a source, for what is its own (`tools/content-check.mjs`).
- The Spring course has its training, its exam room and its flashcards, still in preparation, with a pilot of the content: twelve questions of the bank, two flashcards and the first three questions of form A. Every answer links to its scene of the Prumathe course "Spring from scratch", published on this day in version 1.0.0 (`site/spring/`, [docs/how-t25-was-made.md](docs/how-t25-was-made.md), T25).
- The engine works for a course whose exam publishes no weights: the home, Train and the readiness go by the objectives of each section. The boss of a section with fewer than ten questions takes all of them. The Kafka course is as it was ([docs/site-contract.md](docs/site-contract.md), T25).
- Two records are proposed: the share of each Spring section in a mock and in the bank, by its objectives ([0008](docs/adr/0008-the-share-of-each-spring-section.md)), and a pass line of 70%, which is of this site and not of the exam ([0009](docs/adr/0009-the-pass-line-of-the-spring-course.md)). The site works with both until the owner decides (T26).
- The guide to write the Spring content is [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md). Each writer has files of their own, eight parts for the bank and four for each form, and the cards T17 to T24 are ready.
- The content checks cover a bank that is written in parts and its fixed forms, and `--of` checks one part alone. `tools/anim-look.mjs` measures the animations of a file in the browser, by hand ([tools/README.md](tools/README.md), T25).
- The Kafka course says "Connect worker", and never "worker" alone, in its explanations, its cases and its animations, and keeps it apart from the connector and its tasks. The questions and their options stay as the exam words them ([docs/site-contract.md](docs/site-contract.md)).

## 2026-12-25

- Lag Zero is the place to prepare for more than one exam, and each exam is a course. The decision is record [0006](docs/adr/0006-more-than-one-exam-each-one-a-course.md), and what is taken for Spring is record [0007](docs/adr/0007-the-content-the-project-takes-for-spring.md) (T15). `README.md`, `AGENTS.md` and [onboarding/project.md](onboarding/project.md) say it.
- `site/index.html` is the main page, where the reader chooses the course and sees the lag of each one. The Kafka course is in `site/kafka/`, with the same content, the same progress and the same views, and the old routes go on to it. What the courses share is in `site/engine/` ([docs/how-t16-was-made.md](docs/how-t16-was-made.md), T16).
- The Spring course starts, in preparation: its field guide has the facts of the exam 2V0-72.22 and its six sections with their objectives, from the exam guide and the exam page of Broadcom (`site/spring/`, T16).
- The counts of each course are in its `course.js`, and not in `onboarding/project.md` ([docs/site-contract.md](docs/site-contract.md), T16).
- The content checks go through every course, and check the main page and the storage keys. They have their own tests, which are a new step of the one command ([tools/README.md](tools/README.md), T16).
- The cards T17 to T25 are added: the Spring questions by section, its two practice exams, its flashcards and the opening of its training. They wait for the units of the Prumathe course.
- Every answer links to the scene of the Prumathe course that explains it, with its title: the bank, both exam forms, the flashcards, the check questions, the incidents, the worked decisions and the models. The content checks fail when one is missing ([docs/site-contract.md](docs/site-contract.md)).
- The Spanish of the site keeps the terms of the exam in English, as the questions do, and the vocabulary gives the Spanish of each one. The rule and its exceptions are in [docs/site-contract.md](docs/site-contract.md).
- Every question of the bank, every flashcard, both exam forms, the cases and the vocabulary have an animation, and the map of the book links to them: 207 animations in all. The content checks fail when one is missing ([docs/how-t14-was-made.md](docs/how-t14-was-made.md), T14).
- The 30 questions of Fundamentals and its 15 flashcards have an animation that explains the answer, and a tip that shows its first steps and gives half of the XP. It is the pilot of T14 ([docs/how-t14-was-made.md](docs/how-t14-was-made.md)).
- The buttons Train and Boss say what they do, over them with the mouse and with the keyboard, and in a line above the list on a phone (`site/app.js`, T13).
- Five questions linked to two lessons that the Prumathe course no longer has. They link to the lessons that took their place, and the content checks fail on a lesson that does not exist (`tools/content-check.mjs`).
- The language of the exam is checked in the page of Confluent: English only (T05).

## 2026-12-05

- The home links to the course "Kafka from scratch" of Prumathe and to its big picture, and every link to Prumathe uses its `workers.dev` address, which opens from the corporate network of the owner. The content checks fail if a file of the site names `prumathe.com` ([docs/site-contract.md](docs/site-contract.md)).
- The first build passed and the code of `main` runs at the address, behind Access ([docs/deployment.md](docs/deployment.md), T09).
- The Worker is connected to this repository: a push to `main` runs the one command and deploys, and other branches do not build ([docs/deployment.md](docs/deployment.md), T09).
- The Worker `lag-zero` exists in Cloudflare, behind Access for all its traffic, and `wrangler.jsonc` has the audience tag of its application. The check of the configuration asks for it. The repository is not connected to the Worker yet ([docs/deployment.md](docs/deployment.md), T09).
- The order of the plan changes: the deployment comes before the browser tests, by decision of the owner ([docs/plan-first-version.md](docs/plan-first-version.md), T09).
- The working environment says how npm reaches the registry on the machine of the owner, where it does not trust the certificate by default ([onboarding/how-we-work.md](onboarding/how-we-work.md), T07).
- The Worker that closes the site is in `worker/`, with `wrangler.jsonc`, the two packages and its contract. It serves a file only to a request with a valid token of Access, and nothing at all until T09 writes the audience ([docs/worker-contract.md](docs/worker-contract.md), [docs/how-t07-was-made.md](docs/how-t07-was-made.md), T07).
- The one command has four steps: the tests of the Worker and the check of the deployment configuration join it. The workflow of GitHub brings the package the tests need ([tools/README.md](tools/README.md), T07).
- The site is in the repository, in `site/`, with its contract and the page of how it was moved ([docs/site-contract.md](docs/site-contract.md), [docs/how-t06-was-made.md](docs/how-t06-was-made.md), T06).
- The one command is `python tools/verify.py`: the checker of the repository and the content checks. The workflow of GitHub and the pages that name the one command follow it ([tools/README.md](tools/README.md), T06).
- T12 is added: the names in Spanish inside the code of the site.
- Two sentences of record 0005 are corrected in place, and the decision stays as it was: the one command is a new program, `tools/verify.py`, and not `tools/check.py`, and Python alone runs only the first step ([docs/adr/0005](docs/adr/0005-one-command-checks-the-content-the-worker-and-the-pages.md)). The owner approved the correction.
- The plan of the first version is written, in five slices that are the cards T06 to T10. T11 is added for the Kafka version ([docs/plan-first-version.md](docs/plan-first-version.md), T03).
- The records 0001 to 0005 are accepted, and the page of the project is confirmed ([docs/adr/README.md](docs/adr/README.md), T01, T02).

## 2026-12-04

- The page of the project is written: what Lag Zero is, who it is for, the first version and how it is known to work ([onboarding/project.md](onboarding/project.md), T01). It waits for the owner to confirm it.
- Five decision records are proposed: the static site on a Cloudflare Worker, the login with a one-time PIN, the content the project takes, the state in the browser and the one command ([docs/adr/README.md](docs/adr/README.md), T02).
- A card asks the owner to check the exam facts against the outline of Confluent (T05).
- The repository starts with the method: the rules in `README.md`, the `onboarding/` folder, the [backlog](BACKLOG.md) and the checker in `tools/check.py` (T04).
