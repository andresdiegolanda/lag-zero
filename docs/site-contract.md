# The site: its contract

What `site/` holds, and what the rest of the project may rely on. The reasons are in the records [0001](adr/0001-a-static-site-served-by-a-cloudflare-worker.md), [0003](adr/0003-the-content-the-project-takes.md) and [0004](adr/0004-progress-and-time-stay-in-the-browser.md).

## What it is

A set of static files. `site/index.html` opens from a clone, with no server and no build step. Everything the reader sees is drawn in the browser from data files.

| File | What it holds |
|---|---|
| `index.html` | The frame of the page, and the order in which the scripts load |
| `app.css` | The styles, with a light and a dark palette |
| `labs.js` | The language switch, the helper that builds the page and the nine interactive models |
| `casebook.js` | The views of the casebook, and the two exam forms built from their rows |
| `app.js` | The engine: state, routes, rounds, the exam room, the flashcards, the map of the book and the time view |
| `data/meta.js`, `data/q-*.js` | The sections, the flashcards, the ranks and the bank of questions |
| `data/c-*.js` | The casebook of Prumathe in English, as it came, and the files of the laboratory kit |
| `data/c-es.js` | The Spanish text of the casebook |
| `downloads/ccdak-labs.zip` | The laboratory kit |

## What it promises

- **Two languages.** Every text of the interface and every explanation exists in Spanish and in English, and `t(spanish, english)` returns the one of the active language. The questions and their options exist in English only.
- **The counts of `onboarding/project.md`.** They are written there and nowhere else in the documents. `tools/content-check.mjs` holds them as the numbers it checks.
- **State in the browser, under three keys of `localStorage`:** `lagzero.v1` for progress, `lagzero.time.v1` for the time metrics and `lagzero.lang` for the language. Nothing about the reader leaves the browser.
- **One request to another origin:** the fonts, from Google Fonts. Where it is blocked, the page falls back to the fonts of the system [INFERRED: the style sheet names system fonts after each web font].
- **Links to Prumathe at one address.** The home links to the course "Kafka from scratch" and to its big picture. Each explanation, each case and each section of the map links to its lesson there. Every one of those links starts at `PRUMATHE`, in `data/meta.js`: the `workers.dev` address of Prumathe, and not `prumathe.com`, which does not open from the corporate network of the owner [INFERRED: the owner reports it].
- **Routes in the hash of the address:** `#inicio`, `#casos`, `#caso-<case>`, `#guardia`, `#entrenar`, `#simulacro`, `#repaso`, `#modelos`, `#fichas`, `#labs`, `#guia`, `#libro` and `#tiempo`. Their names, and the names inside the code, are in Spanish until T12.

## What is checked

`tools/content-check.mjs` loads the data files that `index.html` loads and fails when:

- a count differs from `onboarding/project.md`;
- a question, a case, a form, a note, an exercise or a glossary term lacks one of its two languages;
- a question is repeated, or an answer points to an option that does not exist;
- a row of an exam form lacks one of its seven fields, or names a case that does not exist;
- a data file is not loaded by `index.html`, or `index.html` loads one that does not exist;
- the laboratory kit is missing;
- the address of Prumathe is not the one above, or a file of the site names `prumathe.com`.

It does not open the pages. That is the work of the browser tests (T08).
