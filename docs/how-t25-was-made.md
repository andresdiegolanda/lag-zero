# How T25 was made: the training of the Spring course

T25 makes the engine, the contract and the checks ready for the content of Spring, and proves the whole path with a pilot. The contract is [site-contract.md](site-contract.md), and the guide for the writers is [how-to-write-spring-content.md](how-to-write-spring-content.md). The content came after it, with the cards T17 to T24, and its review is in [../reviews/2026-12-26.md](../reviews/2026-12-26.md). The course stays in preparation until the owner decides on the two records of T26.

## How it works

The engine was made for an exam whose sections have a weight. A course can now have none. The home and Train show how many objectives each section has, and the readiness weighs a section by its share of a mock (record [0008](adr/0008-the-share-of-each-spring-section.md)). The objectives come from the field guide, so nothing is written twice.

The bank is written in parts. `bank`, in `site/spring/course.js`, gives each part its section, its numbers and its objectives, and each part has two files that nobody else edits. The questions carry their number, because the progress of the reader is stored under it: with the numbers given by the order of the files, one more question in a file would move the progress of all that come after.

The two practice exams are lists of plain questions in `window.FORMS`, where the casebook leaves the ones of Kafka. The exam room is the same for both. Each form is written in four parts, and `forms`, in `site/spring/course.js`, gives each part its places among the 60, what it owes of each section and its objectives. The place names the animation, so two parts never use the same name.

While the course is in preparation:

- A form that is not whole says how many questions it has, and shows none.
- A random mock takes what there is, does not pass anything and says why.
- A section with fewer than eight questions has no boss.

## How it was built

1. The titles of the 58 lessons and of their scenes were taken from the sources of the Prumathe course, version 1.0.0, by a program for one use that runs each lesson file and reads its titles. `site/spring/data/prumathe.js` says so.
2. The engine: what used the weight, the size of the boss, the forms, and the words after an answer, which were jokes about Kafka and now belong to each course.
3. The checks: what each file has to say, and what only shows when the files are together. `--of` checks one part alone.
4. The pilot: twelve questions, two flashcards and three questions of form A, each with its animation and its scene.
5. The guide for the writers, with what the pilot taught.

## What was decided

- The shares and the size of the bank are record [0008](adr/0008-the-share-of-each-spring-section.md), and the pass line is record [0009](adr/0009-the-pass-line-of-the-spring-course.md). Both are proposed, and the site works with them until the owner decides (T26). `onboarding/how-we-work.md` asks for an accepted record before the code. Here the code goes first, because the content of the six sections waits for it, and both numbers change in one line each.
- The boss of a section with fewer than ten questions takes all of them, and is beaten with 8 of each 10. Security has eight.
- A question names its objective and its sources. The checks use both: no objective is left without a question when the course opens, and no source is of another version.
- The course opens on its field guide while it is in preparation, and its other parts are in the navigation. When it opens, the home goes first.

## What failed and was changed

- Each form was one file of questions and one of animations. Sixty questions are too many for one writer, so each form has four parts, and the three questions of the pilot moved to theirs.
- The first plan left the numbers of the questions to the order of the files, as in Kafka. With three files for Spring Core written at once, that would have moved the progress of the readers.
- The tests of the checks had the counts of the pilot written in them, and would have failed with the first section delivered. They break the site in a way that does not depend on how much there is.
- Those tests still looked for the words of the pilot, and would have failed as soon as one was corrected or replaced. Now each one adds a line of code at the end of a copy of the file, which breaks what the file has just made.
- The first guide let a form ask about a mechanism of the bank with another situation. The writers did so, and the forms could be answered from the training. The guide asks now for another fact.
- The checks refused the pages of Tomcat, and one question about the context path of an installed Tomcat needed one as its source. They accept them now.
- The tip of the flashcard about propagation had two right candidates, `REQUIRED` and `NESTED`. Its first step says now that both parts stand or fall together.

## What was checked

This was with the pilot, before the rest of the content. By hand with Chrome on the machine of the owner, the site of before against the site after the change [PROVEN: a script run on 2026-12-26; it is not in the one command, which is T08]:

- The 12 views of Kafka and its 17 cases have the same HTML as before, with the same saved state, in both languages: 58 comparisons. The end of a boss that is lost says the same.
- A round of Kafka played before the change is read after it, at the same address and in the same browser. Form A of Kafka gives 100%.
- Train asks the twelve questions of the pilot in both languages. Each one offers its tip, shows the rest of the animation after the answer, and links to its scene. The twelve links open that scene at the address of Prumathe.
- A random mock runs with its clock of 130 minutes, and its correction shows the animation of what was missed. The flashcards turn, with their link and their animation.
- With the bank and the forms filled up to their size with copies, the exam room offers the two forms, a form and a mock have 60 questions with none repeated and the sections mixed, the line of 70% is applied, and the boss of Security can be beaten.
- No page is wider than a window of 360 pixels, and the course opens from a clone with no server.
- No text of the 17 animations leaves its box or lies over another piece, in either language [PROVEN: `tools/anim-look.mjs` over every file that has animations, 2026-12-26].

## What was not checked

- The dark palette, for the new animations.
- Browsers other than Chrome, and the redirects of the real Worker.
- Whether the questions are as hard as the ones of the exam. Nobody who works here has seen them, and nobody may copy them.
