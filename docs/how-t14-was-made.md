# How T14 was made: the animations

T14 gives everything the site asks or explains something to see: the 146 questions of the bank, the 47 flashcards, the 120 questions of the two exam forms, the 17 cases and the 45 terms of the vocabulary. The contract is [site-contract.md](site-contract.md).

## How it works

An animation is data: a list of steps, each with its two texts and the pieces that change over the step before. `site/engine/anim.js` draws the pieces as SVG and moves them with the transitions of CSS, so a reader who asked the system for less motion sees the same steps with no movement. The files `site/kafka/data/v-*.js` hold the 207 animations. A question names its own in `v`; a flashcard, in `CARD_ANIM`; the forms, the cases and the vocabulary, in `v-forms.js`.

The first number of an animation says how many of its steps are the tip. After the answer, the player opens at the first step the tip left out, or at the start when there was no tip. The cases, the vocabulary and the correction of an exam show it whole.

## What was decided

- One animation for each mechanism, not for each question. In the bank nearly every question has a mechanism of its own, so little is reused there. The forms ask again about the same mechanisms: only 32 of their 120 questions needed an animation that the bank did not have.
- Fundamentals was made first, as a pilot, and the owner saw it before the rest.
- A flashcard asks for a bare fact. Its tip gives a reason to remember the value, such as the weekend that seven days of retention cover, and then shows some candidates, with the right one among them.
- Most drawings of the other sections come from a few helpers in `site/engine/anim.js`: a row of boxes with arrows, a log with its records, a set of candidates and a flashcard. A new animation is a few lines of data.
- The map of the book links to the cases of each section, which hold the animations: an animation has no title of its own to link to.
- The page Models was not the base: its models are moved with controls and have no order of steps.
- On a narrow screen the drawing keeps its size and scrolls to the side. Made smaller, its texts could not be read.

## What was checked

- Every step of every animation, 1450 with the two languages, measured in the browser in the light and in the dark palette: no text leaves its box or the drawing, and none covers another [PROVEN: run with Chrome on the machine of the owner, 2026-12-25].
- The walk of the site: a round of each section with the tip in every question, the XP with a tip and without one, a boss, the 47 flashcards, a change of language half way, a phone, the correction of a random mock exam and of both forms with their 60 animations each, the 17 cases, the 45 terms and the map of the book [PROVEN: the same run]. These tests are not in the one command: that is T08.
- The content checks fail when a question, a flashcard, a question of a form, a case or a term has no animation, and when a tip has the text of the right option.
