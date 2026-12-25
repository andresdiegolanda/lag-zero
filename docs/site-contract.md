# The site: its contract

What `site/` holds, and what the rest of the project may rely on. The reasons are in the records [0001](adr/0001-a-static-site-served-by-a-cloudflare-worker.md), [0003](adr/0003-the-content-the-project-takes.md) and [0004](adr/0004-progress-and-time-stay-in-the-browser.md).

## What it is

A set of static files. `site/index.html` opens from a clone, with no server and no build step. Everything the reader sees is drawn in the browser from data files.

| File | What it holds |
|---|---|
| `index.html` | The frame of the page, and the order in which the scripts load |
| `app.css` | The styles, with a light and a dark palette |
| `labs.js` | The language switch, the helper that builds the page and the nine interactive models |
| `anim.js` | The pieces that the animations are made of, and their player |
| `data/v-*.js` | The animations of the sections, and the flashcards that use them. `v-forms.js` says which animation each question of the exam forms, each case and each term of the vocabulary shows |
| `casebook.js` | The views of the casebook, and the two exam forms built from their rows |
| `app.js` | The engine: state, routes, rounds, the exam room, the flashcards, the map of the book and the time view |
| `data/meta.js`, `data/q-*.js` | The sections, the flashcards, the ranks and the bank of questions |
| `data/c-*.js` | The casebook of Prumathe in English, as it came, and the files of the laboratory kit |
| `data/c-es.js` | The Spanish text of the casebook |
| `data/prumathe.js` | The scene of the Prumathe course that explains each answer, and the titles of its lessons |
| `downloads/ccdak-labs.zip` | The laboratory kit |

## What it promises

- **Two languages.** Every text of the interface and every explanation exists in Spanish and in English, and `t(spanish, english)` returns the one of the active language. The questions and their options exist in English only.
- **The terms of the exam stay in English in the Spanish text.** The exam is in English only, so the Spanish says consumer group, batch, segment, retention, compaction, rebalance, header, follower, fencing, committed offset, sequence number, grace period, tombstone, state store, schema, converter, connector, source and sink, in the explanations, the cases, the models and the animations. The vocabulary, in `data/c-es.js`, gives the Spanish of each one at the end of its definition. These everyday words stay in Spanish: topic, partition, producer, consumer, leader, replica, record, key, value, event, cluster, coordinator, transaction, window and idempotence. The vocabulary shows the English name beside them.
- **The counts of `onboarding/project.md`.** They are written there and nowhere else in the documents. `tools/content-check.mjs` holds them as the numbers it checks.
- **State in the browser, under three keys of `localStorage`:** `lagzero.v1` for progress, `lagzero.time.v1` for the time metrics and `lagzero.lang` for the language. Nothing about the reader leaves the browser.
- **One request to another origin:** the fonts, from Google Fonts. Where it is blocked, the page falls back to the fonts of the system [INFERRED: the style sheet names system fonts after each web font].
- **Links to Prumathe at one address.** The home links to the course "Kafka from scratch" and to its big picture. Each case and each section of the map links to its lessons there. Every one of those links starts at `PRUMATHE`, in `data/meta.js`: the `workers.dev` address of Prumathe, and not `prumathe.com`, which does not open from the corporate network of the owner [INFERRED: the owner reports it].
- **Every answer links to the scene of Prumathe that explains it.** The link stands under the explanation, and only once the answer is given: in Train, the bosses, Review, sudden death and the daily challenge, in the correction of every exam, on a flashcard that is turned, and in the check questions, the worked decisions and the incidents of the casebook. The models have it below their controls. It opens the lesson on that scene, in the language of the reader. A question names its scene in `p`, as `lesson/scene`; the rest are in `data/prumathe.js`, with the titles of the lessons and the scenes. The content checks fail when an answer has none or names one that does not exist in that file; they do not read the course, so a title that changes there is changed here by hand. Where the course does not teach the exact point, the link goes to the nearest scene.
- **An animation never gives the answer away before it is time.** The first steps of each one are its tip: they use other data than the question, name no option as the right one and stop before the consequence. Train, Review and the daily challenge offer the tip, and a question answered with it gives half of its XP; so does a flashcard. The bosses, sudden death and the exams offer none. The whole animation is shown after the answer, and in an exam, in its correction. The reader moves every step.
- **Routes in the hash of the address:** `#inicio`, `#casos`, `#caso-<case>`, `#guardia`, `#entrenar`, `#simulacro`, `#repaso`, `#modelos`, `#fichas`, `#labs`, `#guia`, `#libro` and `#tiempo`. Their names, and the names inside the code, are in Spanish until T12.

## What is checked

`tools/content-check.mjs` loads the data files that `index.html` loads and fails when:

- a count differs from `onboarding/project.md`;
- a question, a case, a form, a note, an exercise or a glossary term lacks one of its two languages;
- a question is repeated, or an answer points to an option that does not exist;
- a row of an exam form lacks one of its seven fields, or names a case that does not exist;
- a question links to a lesson that the Prumathe course does not have;
- a question, a flashcard, a question of an exam form, a case or a term of the vocabulary lacks its animation, an animation is used by nothing, lacks a language, has a tip of fewer than two steps or nothing left for the answer, or its tip has the text of the right option;
- a data file is not loaded by `index.html`, or `index.html` loads one that does not exist;
- the laboratory kit is missing;
- the address of Prumathe is not the one above, or a file of the site names `prumathe.com`.

It does not open the pages. That is the work of the browser tests (T08).
