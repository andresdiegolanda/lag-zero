# Backlog

Everything pending in Lag Zero lives here, with its owner (the rule "Everything pending has an owner"). This file is what rules.

- Updated: 2026-12-26
- Note: The Worker `lag-zero` is in Cloudflare, behind Access, connected to this repository: a push to `main` runs the one command and deploys. T09 waits for the owner, who signs in with a code (under "Waiting"). The one command is `python tools/verify.py`, with five steps. The site has a main page and two courses: Kafka, complete, and Spring, in preparation. The content of Spring is whole: the bank, the two practice exams and the flashcards are written, reviewed and corrected (T17 to T24, [reviews/2026-12-26.md](reviews/2026-12-26.md)). What the course waits for to open is the owner, who accepts or rejects two choices (T26). Then it is opened (T25). The next card for development is the browser tests in the one command (T08). T05 is ready for the owner.
- Repository: https://github.com/andresdiegolanda/lag-zero

## How it works

Each `##` with the name of a column groups cards, and each `###` inside is a card. Moving a card is moving its block to another column and adding a line to its log. Inside a column, the order is the priority: the first card under "Ready" is the next one.

After every change the checker is run (`python tools/check.py`). It checks these rules:

- A card under "Ready" or "In progress" has all the cards it depends on under "Done".
- A card under "Blocked" depends on at least one card that is not done. Otherwise it goes under "Ready".
- A card under "Waiting" says for whom or for what it waits, and since when.
- A card under "Done" has all its stages and its list ticked.
- Every card has a type and an owner.
- One card is in progress at a time.

### Columns

| Column | What it means |
|---|---|
| Blocked | It waits for another card |
| Ready | It can be done now |
| In progress | Someone is doing it |
| Waiting | A decision, another person or some material |
| Done | Finished. It is not deleted |

### Types and stages

The stages are the fixed cycle of each type. The list is free. A stage that does not apply is ticked and says so: `- [x] Diagrams: none needed`.

| Type | Stages |
|---|---|
| Document | Draft; Grades and sources; Diagrams; Reread and checked |
| Decision | Context and alternatives; Sources checked; Written; Accepted |
| Component | Contract; Code; Tests; How it was made page |
| Tool | Written; Tried; Documented |
| Check | (no stages) |
| Management | (no stages) |

### Owners

| Owner | Who it is |
|---|---|
| development | The session that is working on the repository, run by a person or by an AI assistant |
| Andrés Landa | The owner of the project: decisions, accesses, keys and material that is not in the repository |

### How a card is written

```markdown
### T99 · Short title, with a verb
- Type: Document
- Owner: development
- Depends on: T02, T05 to T07
- Waiting for: (only under Waiting) whom or what
- Since: (only under Waiting) YYYY-MM-DD
- Last contact: (optional, under Waiting) YYYY-MM-DD
- Goes on without it: (optional, under Waiting) YYYY-MM-DD, and what is assumed from then on
- Detail: [path/to/document.md](path/to/document.md)

Free notes.

Stages:
- [x] Draft
- [ ] Grades and sources
- [ ] Diagrams
- [ ] Reread and checked

List:
- [ ] Something concrete to do

Log:
- YYYY-MM-DD: What happened.
```

## In progress

## Ready

### T08 · Run the browser tests in the one command
- Type: Tool
- Owner: development
- Depends on: T07
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Slice 3. The browser tests open every page of every course in both languages and answer both exam forms of Kafka. The workflow of GitHub gets Node.js and a browser.

Stages:
- [ ] Written
- [ ] Tried
- [ ] Documented

Log:
- 2026-12-05: Created by T03.
- 2026-12-05: T07 is done, so it is ready.
- 2026-12-05: A note for the tests of the exam forms. An attempt shuffles the questions, and a single choice answer cannot be taken back with a click. So a test that wants one question left without an answer has to skip it while it answers, and not undo the first one afterwards: undoing works only when the first question is a multiple response one, which made the test by hand fail some of the time.
- 2026-12-25: The site has a main page and a folder for each course. What was checked by hand, and has to be here, is listed in [docs/how-t16-was-made.md](docs/how-t16-was-made.md): the old routes, a state saved before, and a course with only some parts.
- 2026-12-26: The training of Spring adds what is listed in [docs/how-t25-was-made.md](docs/how-t25-was-made.md), and `tools/anim-look.mjs` measures the animations. Both are run by hand until this card.

### T05 · Check the exam facts against the outline of Confluent
- Type: Check
- Owner: Andrés Landa

The outline of the exam is a PDF that a program is not allowed to read, so the owner reads it: https://assets.confluent.io/m/26d0f06b432e68e9/original/20250414-DS-Certified_Developer_Apache_Kafka.pdf. What `onboarding/project.md` assumes is corrected with what it says.

List:
- [ ] The six sections and the weight of each one
- [ ] The language of the exam
- [ ] What the outline leaves out
- [ ] Whether a pass mark is published

Log:
- 2026-12-04: Created by T01, which assumes these facts.
- 2026-12-25: The certification page of Confluent says that all its exams are in English (https://www.confluent.io/certification/). The questions of the site stay in English only.

### T28 · Add matching questions and more multiple choice to the Kafka training
- Type: Check
- Owner: development

The bank has 137 single choice questions, 6 of multiple choice and none of matching, while the forms have the three kinds. Whoever trains meets matching for the first time in form A. Some questions of the bank are written again as matching, or as multiple choice, so the total does not grow.

List:
- [ ] How many of each kind, for each section
- [ ] The questions, with their explanation in both languages, their scene and their animation
- [ ] The counts of the course and the content checks

Log:
- 2026-12-26: Created by T27, which left it out.

## Waiting

### T26 · Accept or reject the two choices of the Spring course
- Type: Decision
- Owner: Andrés Landa
- Waiting for: Andrés Landa, who accepts or rejects the records 0008 and 0009
- Since: 2026-12-26
- Detail: [docs/adr/README.md](docs/adr/README.md)

The exam guide publishes no weights and no percentage to pass, so two numbers are a choice of the project: how many questions of each section a mock and the bank have ([0008](docs/adr/0008-the-share-of-each-spring-section.md)), and the pass line ([0009](docs/adr/0009-the-pass-line-of-the-spring-course.md)). The site works with both until the decision. Another line is one number in `site/spring/course.js`. Other shares, once the content is written, mean more questions for some sections.

Stages:
- [x] Context and alternatives
- [x] Sources checked
- [x] Written
- [ ] Accepted

Log:
- 2026-12-26: Created by T25.
- 2026-12-26: The content is written with the shares of record 0008, and this decision is the only thing that the opening of the course (T25) waits for.

### T09 · Deploy the Worker and sign in with a PIN
- Type: Management
- Owner: development
- Depends on: T07
- Waiting for: Andrés Landa, who signs in at the address with a code, and tries an address that is not on the policy
- Since: 2026-12-05
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Slice 4. It is done in the Cloudflare account of the owner, and the owner receives the PIN.

List:
- [x] The Worker `lag-zero` created in Cloudflare
- [x] The Worker connected to this repository, with the builds of other branches off
- [x] The Access application over the address, with the one-time PIN and the policy of record 0002
- [x] The audience tag written in `wrangler.jsonc`, the check of the configuration no longer accepting an empty one, and the one command passing
- [ ] The owner signed in with a PIN
- [ ] An address that is not on the policy got no entry

Log:
- 2026-12-05: Created by T03.
- 2026-12-05: T07 left `ACCESS_AUD` empty, and the check of the configuration accepting it. This card closes both ([docs/how-t07-was-made.md](docs/how-t07-was-made.md)).
- 2026-12-05: The owner moved this card ahead of T08, so it depends on T07 ([docs/plan-first-version.md](docs/plan-first-version.md)). Commit and push are authorized.
- 2026-12-05: The Worker exists, with the starter code of Cloudflare, behind Access for all its traffic, with the policy `Lag Zero readers` and sessions of six hours. A request with no session gets the sign-in page. The audience is in `wrangler.jsonc` and the check asks for it ([docs/deployment.md](docs/deployment.md)). The sign-in page also offers the sign-in with a Cloudflare account, beside the code by email.
- 2026-12-05: The repository is not connected. GitHub asks the owner for his passkey before Cloudflare can be given this repository. Waiting for him.
- 2026-12-05: The owner gave Cloudflare this repository. The Worker is connected to it: `main` builds and deploys, other branches do not, and the build runs the one command first. Waiting for his sign-in.
- 2026-12-05: The first build passed: the one command ran in the build of Cloudflare, and the code of `main` is deployed. A request with no session still gets the sign-in page.

## Blocked

### T25 · Open the training of the Spring course
- Type: Component
- Owner: development
- Depends on: T17 to T24, T26
- Detail: [docs/how-t25-was-made.md](docs/how-t25-was-made.md)

It is opened when its content is whole and the two choices of T26 are decided. The engine was made for a course with published weights, and Spring has none.

Stages:
- [x] Contract: [docs/site-contract.md](docs/site-contract.md)
- [x] Code
- [x] Tests: `tools/content-check.mjs`, with its own tests in `tests/content/`; by hand in the browser, until T08
- [x] How it was made page: [docs/how-t25-was-made.md](docs/how-t25-was-made.md)

List:
- [x] In `site/spring/course.js`: `prumathe.open`, the new parts, the counts and the texts of the flashcards
- [x] The home, Train and the readiness, without the weight of a section
- [x] How many questions of each section a random mock takes, written as a choice of the project: record [0008](docs/adr/0008-the-share-of-each-spring-section.md), proposed (T26)
- [x] The pass line of the course: record [0009](docs/adr/0009-the-pass-line-of-the-spring-course.md), proposed (T26)
- [x] The ranks of the course
- [x] A pilot: two questions of each section, two flashcards and three questions of form A
- [x] The guide for the writers: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)
- [x] The bank, the two forms and the flashcards, whole (T17 to T24)
- [ ] `open`, once T26 is decided, with `inicio` first in `parts` and `about` and `tagline` as those of a course that is open

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: Size: large. The engine, the contract, the checks, the guide for the writers and the pilot are made. Commit and push are not part of the task: whoever checks the work does them. What is left is to open the course, so the card waits for the content (T17 to T24) and for the two proposed records (T26).
- 2026-12-26: The content is whole and reviewed, so only T26 is left. The texts of the course say so in both languages, and `open` is still `false`. The numbers of the questions can change only until the course opens, because the progress is stored under them.

### T10 · Open the site from the corporate network and from a phone
- Type: Check
- Owner: Andrés Landa
- Depends on: T09
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Slice 5. It is the second measure of `onboarding/project.md`.

List:
- [ ] Opened from the corporate network, and signed in
- [ ] Opened from a phone, and signed in

Log:
- 2026-12-05: Created by T03.

### T11 · Bring the casebook and the bank to one Kafka version
- Type: Document
- Owner: development
- Depends on: T10
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Record 0003 leaves two baselines side by side: Kafka 4.1 for the casebook and the laboratory, and 4.3.1 for the bank and the flashcards. Every case is read against the documentation of one version, and what differs is corrected.

Stages:
- [ ] Draft
- [ ] Grades and sources
- [ ] Diagrams
- [ ] Reread and checked

Log:
- 2026-12-05: Created by T03.

### T12 · Rename the Spanish names of the site code to English
- Type: Component
- Owner: development
- Depends on: T10
- Detail: [docs/how-t06-was-made.md](docs/how-t06-was-made.md)

The comments of the site are in English. The names inside the code, the keys of the data and the routes are in Spanish, and `onboarding/how-we-work.md` asks for English everywhere. Renaming them touches every file of `site/`, so it waits for the first version and for the browser tests of T08.

Stages:
- [ ] Contract
- [ ] Code
- [ ] Tests
- [ ] How it was made page

Log:
- 2026-12-05: Created by T06.
- 2026-12-25: The routes are used outside the site too, in saved links. `site/engine/home.js` has the list of the ones that go on to the Kafka course, and renaming them has to keep the old names working.

## Done

### T27 · Make the score say what the reader knows
- Type: Check
- Owner: development
- Detail: [docs/site-contract.md](docs/site-contract.md)

An outside evaluation of the site found that the right option was nearly always the longest one, that a question could be mastered in one sitting or with the tip, and that one good mock was enough for the page to recommend a date.

List:
- [x] The options of the Kafka bank, of forms A and B and of the check questions, even in length; the ones of Spring measured, and corrected where the right one was the shortest
- [x] The check questions of the casebook, shuffled
- [x] Three questions of Kafka corrected or replaced
- [x] Mastered on two days and with no tip, and the date by the first attempts at the two forms
- [x] The limit in the content checks, with its tests

Log:
- 2026-12-26: Size: medium. Done. What the evaluation asked for and stays out: more questions than the 146 of the bank and a scale of mastery with six levels. The kinds of question are T28.

### T17 · Write the Spring questions of Spring Core
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 1 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It has three writers: `core-a` (24 questions), `core-b` (24) and `core-c` (10). Ready.
- 2026-12-26: The 58 questions are written. The reviewers answered them without the key, and all matched. K1, K2, K7 and K52 were written again, because they repeated a question of the bank or a check of Prumathe. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T18 · Write the Spring questions of Data Management
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 2 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It is the part `data`, of 24 questions. Ready.
- 2026-12-26: The 24 questions are written. The reviewer answered them without the key, and all matched. D1, D2 and D7 were written again, because they repeated a question of the bank or a check of Prumathe. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T19 · Write the Spring questions of Spring MVC
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 3 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It is the part `mvc`, of 16 questions. Ready.
- 2026-12-26: The 16 questions are written. The reviewer answered them without the key, and all matched. M11 was written again, because it repeated a question of the bank. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T20 · Write the Spring questions of Testing
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 4 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It is the part `testing`, of 21 questions. Ready.
- 2026-12-26: The 21 questions are written. The reviewer answered them without the key, and all matched. The explanation of T6 said something false and was corrected. T1 and T11 were written again, because they repeated a question of the bank or a check of Prumathe. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T21 · Write the Spring questions of Security
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 5 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It is the part `security`, of 8 questions. Ready.
- 2026-12-26: The 8 questions are written. The reviewer answered them without the key, and all matched. S1 and S2 were written again, because they repeated a check of Prumathe. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T22 · Write the Spring questions of Spring Boot
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

The bank for section 6 of the exam, against its objectives in `site/spring/data/guide.js`. Each question has its explanation in both languages, its animation and the scene that explains it.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left its files, the guide and two questions. It is the part `boot`, of 23 questions. Ready.
- 2026-12-26: The 23 questions are written. The reviewer answered them without the key, and all matched. B19 promised a 403 where the client sees a 401, and was corrected. B1, B2 and B5 were written again, because they repeated a question of the bank or a check of Prumathe. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T23 · Write the two practice exams of Spring
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

Two fixed forms of 60 questions in 130 minutes, over the six sections. They stay apart from the bank, so that they are unseen at the final rehearsal.

Stages:
- [x] Draft
- [x] Grades and sources: each question names its sources, and what no page says has a comment with its proof
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left the exam room, the files of the two forms, the guide and the first three questions of form A. Each form has four parts, each one with its own files: `form-a-1` to `form-a-4`, and `form-b-1` to `form-b-4`. Ready.
- 2026-12-26: The 120 questions are written. The reviewers answered them without the key, and all matched. Place 58 of form A promised a 403 where the client sees a 401. 86 were written again, most of them because the bank, the other form or a flashcard gave them away, and 17 changed in a third round. The last reading for repeats left two borderline pairs, FB23 and FB58: they were written again after it, and read once more. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T24 · Write the flashcards of Spring
- Type: Document
- Owner: development
- Detail: [docs/how-to-write-spring-content.md](docs/how-to-write-spring-content.md)

What has to be known by heart: default values, annotations and what each one does, scopes, propagation levels. Each one with its animation and its scene.

Stages:
- [x] Draft
- [x] Grades and sources: each flashcard names its sources
- [x] Diagrams: each one has its animation
- [x] Reread and checked: [reviews/2026-12-26.md](reviews/2026-12-26.md)

Log:
- 2026-12-25: Created by T16.
- 2026-12-26: The Prumathe course is published, version 1.0.0. T25 left the files, the guide and two flashcards. It is the part `cards`. Ready.
- 2026-12-26: The 50 flashcards are written. The reviewer answered them without turning them, and all matched. Two objectives had no flashcard and have one now, in the place of two that said what others say. What was found is in [reviews/2026-12-26.md](reviews/2026-12-26.md). The commit is made after the work is checked. Done.

### T16 · Make the main page and give each exam its course
- Type: Component
- Owner: development
- Depends on: T15
- Detail: [docs/how-t16-was-made.md](docs/how-t16-was-made.md)

The main page lets the reader choose the course. The Kafka course moves under it with nothing lost: its progress, its routes and its content. The Spring course starts in preparation, with its field guide.

Stages:
- [x] Contract: [docs/site-contract.md](docs/site-contract.md)
- [x] Code
- [x] Tests: `tools/content-check.mjs` for every course, with its own tests in `tests/content/`; by hand in the browser, until T08
- [x] How it was made page: [docs/how-t16-was-made.md](docs/how-t16-was-made.md)

Log:
- 2026-12-25: Created. Size: large. The owner took the decision and authorized the whole task. The commit is made after the work is checked.
- 2026-12-25: The main page, the engine, the two courses and the checks are made. What stays pending of Spring is in T17 to T25. Done.

### T15 · Decide how the project holds more than one exam
- Type: Decision
- Owner: development
- Detail: [docs/adr/0006-more-than-one-exam-each-one-a-course.md](docs/adr/0006-more-than-one-exam-each-one-a-course.md)

Two records: how several exams live in one site, and what content the project takes for Spring ([0007](docs/adr/0007-the-content-the-project-takes-for-spring.md)).

Stages:
- [x] Context and alternatives
- [x] Sources checked
- [x] Written
- [x] Accepted

Log:
- 2026-12-25: Created. Size: large. The owner took both decisions on this day, so the records 0006 and 0007 are accepted. Done.

### T14 · Give everything a visual explanation
- Type: Component
- Owner: development
- Detail: [docs/how-t14-was-made.md](docs/how-t14-was-made.md)

The goal: everything the site asks or explains can be seen, not only read. It starts with the questions: a button "Tip" in each question of Train, before the answer is confirmed. It opens a short animation of the mechanism the question is about, and it does not say which option is right: it shows how the thing works, and the reader draws the conclusion. The animation uses other data than the question, names no option, and stops before the consequence that is asked. After the answer is confirmed, it can be seen again to its end.

Where it goes, and when it shows:

- Train, Review and the daily challenge: a tip before the answer, and the whole animation after it.
- Flashcards, 47 default values: a tip that shows what the setting controls, without its value, and the whole animation, with the value, when the card is turned.
- Boss and sudden death: no tip, because they measure what is known. The whole animation goes with the explanation, after each answer.
- Mock exams, forms A and B included: nothing during the exam. The whole animation goes in the correction at the end.
- Cases, field guide and book map: each idea that has an animation links to it.

There are 146 questions in the bank, and many share a mechanism, so an animation belongs to a mechanism and each question names its own. A pilot comes first, with the section Fundamentals and its flashcards, and the owner sees it before the rest. Whether the animations are drawn here, start from the page Models, which already draws some mechanisms, or come from the scenes of the Prumathe Kafka course, and whether a tip lowers the XP of the question, are decided with the pilot.

Stages:
- [x] Contract: [docs/site-contract.md](docs/site-contract.md)
- [x] Code
- [x] Tests: by hand in the browser, until T08
- [x] How it was made page

Log:
- 2026-12-25: Created.
- 2026-12-25: The owner extended it from the questions of Train to the whole site, flashcards included.
- 2026-12-25: The pilot is made: 41 animations for the 30 questions and the 15 flashcards of Fundamentals. A tip gives half of the XP. The owner authorized commit and push.
- 2026-12-25: The owner saw the pilot and asked for the rest. The other five sections, the 32 flashcards left, the two exam forms, the cases, the vocabulary and the map of the book have their animations: 207 in all. Done.

### T13 · Say what Train and Boss do when the mouse is over them
- Type: Component
- Owner: development

The buttons Train and Boss, on the home and on the page of the sections, do not say how they differ. A short text over each one says it, in both languages like the rest of the interface, and also with the keyboard and on a phone, where there is no mouse. What it says comes from `site/app.js`:

- Train: to learn. 8 questions of the section, first the ones you missed and then the new ones, with no limit of mistakes.
- Boss: to prove it. 10 questions of the section at random, with 3 lives. You win with 8, and the first win gives 100 XP.

Stages:
- [x] Contract: none needed
- [x] Code
- [x] Tests: by hand in the browser, until T08
- [x] How it was made page: none needed

Log:
- 2026-12-25: Created. It is a small change, for a later session.
- 2026-12-25: Done. The text is over each button with the mouse and with the keyboard, and in a line above the list on a phone.

### T04 · Bootstrap the repository
- Type: Management
- Owner: development

List:
- [x] The structure of the method, created by the script of Project Boot 1.4.0
- [x] The checker in `tools/check.py`, ending with "All good"

Log:
- 2026-12-04: Done.

### T01 · Write what the project is
- Type: Document
- Owner: development
- Detail: [onboarding/project.md](onboarding/project.md)

With the owner: what it is, who it is for, what goes into the first version, what stays out and how we know it works. The last part matters most: it says what is measured, against what, and what result is enough.

Stages:
- [x] Draft
- [x] Grades and sources
- [x] Diagrams: none needed
- [x] Reread and checked

List:
- [x] Confirmed by the owner

Log:
- 2026-12-04: Created with the repository.
- 2026-12-04: Size: medium. Commit and push are not authorized yet. The page is written from the goals the owner gave, and waits for the owner to confirm it. Nothing is committed.
- 2026-12-05: The owner confirmed the page, with 85% on both exam forms as the threshold. Commit and push are authorized. Done.

### T02 · Write the first decisions
- Type: Decision
- Owner: development
- Detail: [docs/adr/README.md](docs/adr/README.md)

Each one a record with the status "proposed", shown to the owner one at a time: the stack, the pieces the project takes, how it is verified, and what stays out of the repository. Nothing about a product or a version is written from memory.

Stages:
- [x] Context and alternatives
- [x] Sources checked
- [x] Written
- [x] Accepted

Log:
- 2026-12-04: Created with the repository.
- 2026-12-04: Size: large. Commit and push are not authorized yet. Five records are written with the status "proposed": the stack, the login, the content, where the state lives and how the project is verified. Nothing is committed.
- 2026-12-05: The owner accepted the records 0001 to 0005. Commit and push are authorized. Done.

### T03 · Write the plan of the first version
- Type: Document
- Owner: development
- Depends on: T01, T02
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

The first version cut into slices that work from end to end, with what is shown at the end of each one and how it is checked. Each slice becomes a card.

Stages:
- [x] Draft
- [x] Grades and sources: the page rests on the records 0001 to 0005 and adds no claim of its own
- [x] Diagrams
- [x] Reread and checked

Log:
- 2026-12-04: Created with the repository.
- 2026-12-05: T01 and T02 are done, so it is ready.
- 2026-12-05: Size: medium. Commit and push are authorized. The plan is written in five slices, and each one is a card: T06 to T10. T11 is the card that record 0003 asks for. Done.

### T06 · Move the site into the repository, with its content checks
- Type: Component
- Owner: development
- Depends on: T03
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Slice 1. The pages, the content and the laboratory kit go into `site/`. The one command counts the content against `onboarding/project.md` and fails when a language is missing.

Stages:
- [x] Contract: [docs/site-contract.md](docs/site-contract.md)
- [x] Code
- [x] Tests: `tools/content-check.mjs`, in the one command
- [x] How it was made page: [docs/how-t06-was-made.md](docs/how-t06-was-made.md)

Log:
- 2026-12-05: Created by T03.
- 2026-12-05: Size: medium. Commit and push are authorized. The site is in `site/`, the one command is `tools/verify.py` and it ends with "All good". The names in Spanish inside the code are left for T12. Done.

### T07 · Close the site behind the Worker
- Type: Component
- Owner: development
- Depends on: T06
- Detail: [docs/plan-first-version.md](docs/plan-first-version.md)

Slice 2. `worker/`, `wrangler.jsonc` and `package.json`. The tests of the Worker and the check of the deployment configuration join the one command.

Stages:
- [x] Contract: [docs/worker-contract.md](docs/worker-contract.md)
- [x] Code
- [x] Tests: `tests/worker/worker.test.mjs` and `tools/deploy-check.mjs`, in the one command
- [x] How it was made page: [docs/how-t07-was-made.md](docs/how-t07-was-made.md)

Log:
- 2026-12-05: Created by T03.
- 2026-12-05: T06 is done, so it is ready.
- 2026-12-05: Size: medium. Commit and push are authorized. The Worker, its configuration and its 18 tests are in, and the one command has four steps. `ACCESS_AUD` is empty until T09, and the Worker serves nothing while it is. Nothing is deployed. Done.
