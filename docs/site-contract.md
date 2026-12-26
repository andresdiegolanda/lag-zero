# The site: its contract

What `site/` holds, and what the rest of the project may rely on. The reasons are in the records [0001](adr/0001-a-static-site-served-by-a-cloudflare-worker.md), [0003](adr/0003-the-content-the-project-takes.md), [0004](adr/0004-progress-and-time-stay-in-the-browser.md), [0006](adr/0006-more-than-one-exam-each-one-a-course.md) and [0007](adr/0007-the-content-the-project-takes-for-spring.md).

## What it is

A set of static files. `site/index.html` opens from a clone, with no server and no build step. It is the main page, where the reader chooses the course. Each course is a folder with its own page and its own content, and all of them share one engine. Everything the reader sees is drawn in the browser from data files.

```mermaid
flowchart LR
    M[index.html<br/>the main page] --> K[kafka/index.html]
    M --> S[spring/index.html]
    KC[kafka/course.js] --> M
    SC[spring/course.js] --> M
    KC --> K
    SC --> S
    E[engine/] --> M
    E --> K
    E --> S
```

| File | What it holds |
|---|---|
| `index.html` | The frame of the main page, and the courses it lists |
| `engine/app.css` | The styles, with a light and a dark palette |
| `engine/lang.js` | The language, its switch, and the helper that builds the page |
| `engine/home.js` | The main page: a card for each course, and the way on for the old routes |
| `engine/anim.js` | The pieces that the animations are made of, and their player |
| `engine/app.js` | The engine of a course: state, routes, navigation, rounds, the exam room, the flashcards, the map of the book, the time view, and the field guide of a course that has `data/guide.js` |
| `<course>/index.html` | The frame of the course, and the order in which its scripts load |
| `<course>/course.js` | What the course is (see "The configuration of a course") |

What only the Kafka course has, in `kafka/`:

| File | What it holds |
|---|---|
| `labs.js` | The nine interactive models |
| `casebook.js` | The views of the casebook, the laboratory and the field guide, and the two exam forms built from their rows |
| `data/meta.js`, `data/q-*.js` | What each section holds, the flashcards, the ranks and the bank of questions |
| `data/v-*.js` | The animations of the sections, and the flashcards that use them. `v-forms.js` says which animation each question of the exam forms, each case and each term of the vocabulary shows |
| `data/c-*.js` | The casebook of Prumathe in English, as it came, and the files of the laboratory kit |
| `data/c-es.js` | The Spanish text of the casebook |
| `data/prumathe.js` | The scene of the Prumathe course that explains each answer, and the titles of its lessons |
| `downloads/ccdak-labs.zip` | The laboratory kit |

What the Spring course has, in `spring/`:

| File | What it holds |
|---|---|
| `data/guide.js` | Its field guide: the facts of the exam, and the objectives of each section |
| `data/meta.js` | The lists that the next files fill, the ranks, and what a round says after an answer |
| `data/prumathe.js` | The titles of the lessons and the scenes of the Prumathe course, taken from its sources by a program |
| `data/q-<part>.js`, `data/v-<part>.js` | The questions of a part of the bank, and their animations |
| `data/q-form-a-<1 to 4>.js`, `data/q-form-b-<1 to 4>.js`, and the same with `v-` | The two fixed practice exams, each one in four parts, and their animations |
| `data/cards.js`, `data/v-cards.js` | The flashcards, and their animations |

## The configuration of a course

`course.js` sets `window.COURSE`, and adds it to `window.COURSES` for the main page. A text is `[spanish, english]`.

| Field | What it says |
|---|---|
| `id` | The name of its folder |
| `open` | `false` while the course is in preparation. The main page and the field guide say so |
| `name`, `title`, `tagline`, `about`, `foot` | Its names and its short texts |
| `exam` | The name, the code, the topic that names it, the minutes and the questions of a form. The rest only when it is used: `score`, the published passing score; `line` and `lineNote`, the pass line of this site, and that it is not a fact of the exam; `note`, about the kinds of question; `mockNote`, where the shares of a mock come from when no weight is published |
| `sections` | The sections of the exam: `id`, `n` in Spanish and `en`, the official name. `w`, the weight in percent, only when it is published, and then for every section. `mock`, how many questions a random mock takes |
| `parts` | The parts it has, in the order of the navigation. The course opens on the first one |
| `counts` | How much of each thing it has. They are written here and nowhere else. `forms` is how many fixed forms are whole, and `unfinished` how many questions there are in each one that is not |
| `bank` | The plan of a bank that is written in parts: for each part, its section `s`, the first and the last number of its questions, `from` and `to`, and its groups of objectives |
| `forms` | The plan of the fixed forms that are written in parts: for each part, its `form`, its first and its last place among the 60, `from` and `to`, how many questions of each section it `owes`, and its objectives, in `groups` |
| `keys` | Its keys of `localStorage`: `state`, `time` and, if there was one, `old` |
| `prumathe` | The course that teaches the subject. While `open` is `false`, no page links to it. `lead` is the line that presents it on the home |
| `casebook`, `cards`, `book` | The texts of those parts that name the subject |

What the home, Train and the readiness show of a section is its weight. In a course with no weights it is how many objectives it has in `data/guide.js`, and the readiness uses its `mock`.

A course is added with a folder, its `index.html`, its `course.js`, and a line in `site/index.html`.

## The shape of the Spring content

The parts of the bank, with their numbers and their objectives, are in `bank`, in `spring/course.js`: `core-a`, `core-b` and `core-c` for Spring Core, and `data`, `mvc`, `testing`, `security` and `boot`. The parts of the two forms are in `forms`: `form-a-1` to `form-a-4`, and `form-b-1` to `form-b-4`. No two parts share a file, so each one can have its writer. How each thing is written, with an example of each kind, is in [how-to-write-spring-content.md](how-to-write-spring-content.md).

| Thing | Where | Shape |
|---|---|---|
| A question of the bank | `KQ.push(...)` in `q-<part>.js` | `id`, the section and the number; `s`, the section; `obj`, the objective of the guide; `t`, `"s"` or `"m"`; `q`, `o` and `a`, the question, the options and the places of the right ones; `e` and `x`, the explanation in Spanish and in English; `p`, the scene; `v`, the animation; `src`, the pages that prove it |
| A question of a form | `FORMS.A.push(...)` in `q-form-a-1.js` to `q-form-a-4.js`, and `FORMS.B.push(...)` in the ones of form B | The same, with no `id`. Its place in the form is the first one of its part, and then the order of the file. It is in no other file, and training never shows it |
| An animation | `D["name"]` in the `v-` file beside the questions | The one of `engine/anim.js`. Its name starts with its question in small letters: `m2-` for M2, `fa24-` for the place 24 of form A, `fb24-` for the one of form B, or `c-` for a flashcard |
| A flashcard | `CARD({...})` in `cards.js` | `key`, `value` and `note`, each one `[spanish, english]`; `s`, `p`, `v` and `src` |
| A rank | `RANKS` in `meta.js` | `[XP from which it holds, name in Spanish, name in English]` |
| What a round says after an answer | `SAYS` in `meta.js` | `ok` and `ko`, lists of `[spanish, english]`. A course without them has the ones of the engine |

The reader sees a form as one exam. The exam room shuffles its questions on every attempt, in every course, so the sections come mixed and the order of the files does not show.

The progress of the reader is stored under the `id` of a question and under the Spanish key of a flashcard, so neither changes once the course is open.

While the course is in preparation, `open: false`, the bank and the forms can be short of their plan. The exam room does not offer a form that is not whole, a random mock takes what there is and passes nothing, and a section with fewer than eight questions has no boss. An open course has all of it.

## What it promises

- **Two languages.** Every text of the interface and every explanation exists in Spanish and in English, and `t(spanish, english)` returns the one of the active language. The questions and their options exist in English only.
- **The terms of the exam stay in English in the Spanish text.** Both exams are in English only. In the Kafka course the Spanish says consumer group, batch, segment, retention, compaction, rebalance, header, follower, fencing, committed offset, sequence number, grace period, tombstone, state store, schema, converter, connector, source and sink, in the explanations, the cases, the models and the animations. The vocabulary, in `kafka/data/c-es.js`, gives the Spanish of each one at the end of its definition. These everyday words stay in Spanish: topic, partition, producer, consumer, leader, replica, record, key, value, event, cluster, coordinator, transaction, window and idempotence. The vocabulary shows the English name beside them. In the Spring course the Spanish says bean, scope, profile, properties, proxy, advice, pointcut, callback, propagation, rollback, controller, endpoint, slice test, auto-configuration and health indicator.
- **What a course chooses is not shown as a fact of its exam.** The page says that the pass line is one of this site, and where the shares of a mock come from when the exam publishes no weight (records [0008](adr/0008-the-share-of-each-spring-section.md) and [0009](adr/0009-the-pass-line-of-the-spring-course.md)).
- **The counts of each course.** They are in its `course.js`, and the content checks count against them.
- **State in the browser, under keys of `localStorage`.** Nothing about the reader leaves the browser.

  | Key | What it holds |
  |---|---|
  | `lagzero.v1`, `lagzero.time.v1` | The progress and the time of the Kafka course. They do not change: the progress of its readers is there |
  | `lagzero.spring.v1`, `lagzero.spring.time.v1` | The same for the Spring course |
  | `lagzero.lang` | The language, shared by every course |

- **The main page only reads the progress.** It draws the board of each course and its lag from the saved state, and writes nothing but the language.
- **One request to another origin:** the fonts, from Google Fonts. Where it is blocked, the page falls back to the fonts of the system [INFERRED: the style sheet names system fonts after each web font].
- **Links to Prumathe at one address.** The home of each course links to its Prumathe course, "Kafka from scratch" or "Spring from scratch", and to its big picture. In Kafka, each case and each section of the map links to its lessons there. Every one of those links starts at `prumathe.url`, in `course.js`: the `workers.dev` address of Prumathe, and not `prumathe.com`, which does not open from the corporate network of the owner [INFERRED: the owner reports it].
- **A Connect worker is never just a worker.** In the explanations, the cases and the animations of the Kafka course, in both languages, the process is the "Connect worker", the connector is what it runs, and the tasks move the data. The questions and their options say "worker" where the exam would.
- **Every answer links to the scene of Prumathe that explains it.** The link stands under the explanation, and only once the answer is given: in Train, the bosses, Review, sudden death and the daily challenge, in the correction of every exam, on a flashcard that is turned, and in the check questions, the worked decisions and the incidents of the casebook. The models have it below their controls. It opens the lesson on that scene, in the language of the reader. A question names its scene in `p`, as `lesson/scene`; the rest are in `data/prumathe.js`, with the titles of the lessons and the scenes, and a flashcard of Spring names its own. The content checks fail when an answer has none or names one that does not exist in that file; they do not read the course, so a title that changes there has to be changed here. Where the course does not teach the exact point, the link goes to the nearest scene.
- **An animation never gives the answer away before it is time.** The first steps of each one are its tip: they use other data than the question, name no option as the right one and stop before the consequence. Train, Review and the daily challenge offer the tip, and a question answered with it gives half of its XP; so does a flashcard. The bosses, sudden death and the exams offer none. The whole animation is shown after the answer, and in an exam, in its correction. The reader moves every step.
- **The right option does not show from outside.** The options come out shuffled in training, in the exams and in the check questions of the casebook, and whoever picks always the longest one, or always the shortest one, gains little or nothing over chance. The content checks measure both in the bank, in each section, in each form and in the check questions: the limit is 40%, and 50% in a set of 10 to 29 questions, where each one weighs more.
- **Mastered means known, and not just seen.** A question is mastered with two right answers in a row, on two different days and with no tip. One with a tip leaves the missed ones and goes no further. The state keeps the day of the first right answer, `d`; a question answered before that was kept uses the day of its last answer, so nobody lost progress.
- **The page says when to book the exam by the first attempts only.** They are the first one at form A and the first one at form B, on different days, with 85% or more in each. The 85% is a choice of this site, and the page says so. A repeated form and a random mock do not count, because their questions are known.
- **Routes in the hash of the address of the course:** `#inicio`, `#casos`, `#caso-<case>`, `#guardia`, `#entrenar`, `#simulacro`, `#repaso`, `#modelos`, `#fichas`, `#labs`, `#guia`, `#libro` and `#tiempo`. A route of a part that the course does not have opens its first part. The names of the routes, and the older names inside the code, are in Spanish until T12.
- **The old addresses go on.** `index.html` with one of those routes opens the same view of the Kafka course. The bare address opens the main page.

## What is checked

`tools/content-check.mjs` goes through every folder of `site/` except `engine/`, and each one is a course. It loads the files that the page of the course loads, and fails when:

- the main page does not list a course, or loads a file that does not exist;
- a course page loads a file that does not exist, does not load one of the scripts of its folder, or does not load `course.js` first and `engine/app.js` last;
- a script of the engine is loaded by no page;
- `course.js` lacks a field, a text lacks a language, or a part is listed with no content, or has content and is not listed;
- two storage keys are the same, or the Kafka keys are not the ones above;
- a count differs from the one of `course.js`;
- a question, a case, a form, a note, an exercise, a glossary term or an objective lacks one of its two languages;
- a question is repeated, or an answer points to an option that does not exist;
- picking always the longest option, or always the shortest one, gets more than the limit above;
- a row of an exam form lacks one of its seven fields, or names a case that does not exist;
- an answer names a scene that the list of the Prumathe course does not have, or a course has questions while its Prumathe course is marked as not published;
- a question, a flashcard, a question of an exam form, a case or a term of the vocabulary lacks its animation, an animation is used by nothing, lacks a language, has a tip of fewer than two steps or nothing left for the answer, or its tip has the text of the right option;
- a field guide has a section with no objectives, an objective out of its place, or no source with its date;
- a course with an exam room has no pass line, or does not say that it is its own; or it has training and no ranks;
- in a bank written in parts: a question is in the wrong file, repeats a number, has an objective that is not of its section, no source or one of another version, another shape than its kind, or a term of the exam in Spanish; two animations have the same name, or one has a name that does not start with its question; two questions are nearly the same, in the bank or in a form; a form has neither its 60 questions nor its place in `unfinished`, or not the share of each section; a part of a form has more questions of a section than it owes, or is full with an objective left out; `mock` or `bank` do not follow the objectives, or `forms` does not give each place, each section and each objective to its part; or the course is open with a part, a form or an objective not covered;
- the laboratory kit is missing;
- the address of a Prumathe course is not its `workers.dev` one, or a file of the site names `prumathe.com`.

Its own tests, in `tests/content/`, break a copy of the site in several of these ways and check that it says so.

With `--of` and the name of a part, it checks only that part. It does not open the pages. That is the work of the browser tests (T08), and until then `tools/anim-look.mjs` measures the animations by hand.
