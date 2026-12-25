# 0006. More than one exam, each one a course

- Status: accepted
- Date: 2026-12-25

## Context

Lag Zero was a course for one exam, the Confluent Certified Developer for Apache Kafka. The owner is going to prepare a second one: Spring Professional Develop, 2V0-72.22, of Broadcom. On 2026-12-25 the owner decided that Lag Zero becomes the place for everything that is specific to the preparation of an exam, for more than one exam, with a main page that lets the reader choose the course. The concepts of each subject are taught in Prumathe.

Three things condition how it is done. The progress of the owner lives in the browser, under the keys of record [0004](0004-progress-and-time-stay-in-the-browser.md), and it must survive. There are links to the views of the site, such as `index.html#entrenar`. And the questions of Spring do not exist yet: each answer links to a scene of a Prumathe course that is not published.

## Decision

- `site/index.html` is the main page. It shows every course and leads to its page.
- Each course is a folder of `site/`, with its own page and its own data files: `site/kafka/` and `site/spring/`. All of them share one engine, `site/engine/`: the scripts and the styles that are not content.
- One small file describes each course, `course.js`, and its page loads it before anything else. It holds the names, the exam facts, the sections, the counts, the parts the course has, the address of its Prumathe course and its storage keys. The main page reads the same files.
- A part that a course does not have is not in its navigation, and its address opens the first part of the course.
- The Kafka course keeps its keys, `lagzero.v1` and `lagzero.time.v1`. Every other course has keys of its own, and the key of the language is shared. The content checks fail if the Kafka keys change or if two courses share one.
- An address of the site of before, `index.html` with one of its routes, goes on to the same view of the Kafka course.
- The Spring course exists from this day, marked as in preparation. It has its field guide, and no part that is empty.
- The name Lag Zero and its measure stay for every course: the lag is what is left to master.

What this changes in `onboarding/project.md`:

- "Lag Zero is a bilingual course to prepare for the Confluent Certified Developer for Apache Kafka exam": it is now the place to prepare several exams, and Kafka is its first course.
- "It has five parts": those are the parts of the Kafka course.
- The counts, which were written in that page, move to the `course.js` of each course.
- "Any developer who prepares the same exam": any developer who prepares one of its exams.
- The content and the preparation are measured for each course.

Record [0005](0005-one-command-checks-the-content-the-worker-and-the-pages.md) stays, with one step more in the one command: the tests of the content checks.

## Reasons

- One engine keeps one copy of the rounds, the exam room, the flashcards and the time view [PROVEN: `site/engine/app.js` draws the 29 views of Kafka with the same HTML as before the change, in both languages, in the comparison described in `docs/how-t16-was-made.md`, 2026-12-25].
- `localStorage` belongs to the origin: the scheme, the host and the port [PROVEN: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage, 2026-12-25]. So the page in `site/kafka/` reads what the page in `site/` saved, and two courses need different keys [PROVEN: a round saved by the site of before was read by the Kafka course after the change, `docs/how-t16-was-made.md`, 2026-12-25].
- The part of an address after `#` does not reach the server, so only the page can send an old route on [PROVEN: https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment, 2026-12-25].
- A course in preparation shows where it is going, and its field guide is already useful [INFERRED: the exam guide is published, and nothing in it waits for the questions].

## Rejected alternatives

- **A second site for Spring.** It would need another Worker, another Access application and a copy of the engine, and the two copies would drift apart.
- **One page with a course switch.** Every page would load the data of all the courses, whose files define the same names, and the old routes would not say which course they mean.
- **A copy of the engine in each course.** Each correction would be made once for each course.
- **New keys for Kafka, with a migration.** It adds a step that can lose the progress, and gains only a tidier name.
- **Hiding the Spring course until it has questions.** The field guide would wait for no reason.
- **Building the exam layer inside Prumathe.** Prumathe teaches concepts and is open. What is specific to an exam stays here, behind the login.

## Costs

- The Kafka course opens one click further from the bare address.
- The addresses of the files change. Only the routes of the pages are sent on, so a saved link to the laboratory kit has to be renewed.
- The list of the old routes stays in `site/engine/home.js`, and T12 has to keep it when it renames the routes.
- A change of the engine reaches every course, so it is checked in all of them.
- The casebook, the laboratory and the models are code of the Kafka course. A second course that wants them needs them generalized first.

## What would reverse it

A course needs so much of its own that the shared engine gets in its way, or the courses need different readers behind the login.
