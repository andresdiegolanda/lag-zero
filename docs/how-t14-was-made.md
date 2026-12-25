# How T14 was made: the animations, first the pilot

T14 gives everything the site asks or explains something to see. This page tells the pilot: the 30 questions of Fundamentals and its 15 flashcards. The contract is [site-contract.md](site-contract.md).

## How it works

An animation is data: a list of steps, each with its two texts and the pieces that change over the step before. `site/anim.js` draws the pieces as SVG and moves them with the transitions of CSS, so a reader who asked the system for less motion sees the same steps with no movement. `site/data/v-fund.js` holds the 41 animations. A question names its own in `v`; a flashcard, in `CARD_ANIM`.

The first number of an animation says how many of its steps are the tip. After the answer, the player opens at the first step the tip left out, or at the start when there was no tip.

## What was decided

- One animation for each mechanism, not for each question. In Fundamentals nearly every question has a mechanism of its own, so the pilot reuses little: two questions share their tip, and four flashcards use the animation of a question. The other sections repeat more.
- A flashcard asks for a bare fact. Its tip gives a reason to remember the value, such as the weekend that seven days of retention cover.
- The page Models was not the base: its models are moved with controls and have no order of steps.
- On a narrow screen the drawing keeps its size and scrolls to the side. Made smaller, its texts could not be read.

## What was checked

- Every step of every animation, 340 with the two languages, measured in the browser in the light and in the dark palette: no text leaves its box or the drawing, and none covers another [PROVEN: run with Chrome on the machine of the owner, 2026-12-25].
- The walk of the site: a round with a tip and without one, the XP of each, a boss, a section with no animations, the 15 flashcards, a change of language half way, the texts over Train and Boss with the mouse and with the keyboard, a phone, and the correction of a random mock exam [PROVEN: the same run]. These tests are not in the one command: that is T08.

## What is left

The questions of the other five sections, 116, and their 32 flashcards; the forms A and B, and the links from the cases, the field guide and the map of the book. It goes on when the owner has seen the pilot.
