# How T16 was made: the main page and the courses

T16 turns the site of one exam into the place for several. The decision is record [0006](adr/0006-more-than-one-exam-each-one-a-course.md), and the contract is [site-contract.md](site-contract.md).

## How it works

The main page and the page of each course are small frames. The main page loads the `course.js` of every course and draws one card for each. A course page loads its own `course.js`, its content and the engine, and the engine draws only the parts that the course lists.

The board on each card is the progress itself: one row for each section, one cell for each question, with the colour it has in the course. It is drawn from the saved state and from the counts of `course.js`, so the main page does not load any question. Spring has its six rows, empty.

## How it was built

1. The files moved: what is content of Kafka to `site/kafka/`, and what is not to `site/engine/`.
2. `labs.js` held two things. The language and the helper that builds the page went to `site/engine/lang.js`, because the main page needs them too. The models stayed with Kafka.
3. What named Kafka inside the engine went to `site/kafka/course.js`: the exam and its minutes, the pass line, the storage keys, the address of Prumathe and the texts about the subject. The name and the weight of each section went there from `data/meta.js`.
4. The navigation is drawn from the list of parts. A route of a part that is not there opens the first one.
5. The Spring course got its `course.js` and its field guide. The guide is data, and the engine draws it, so another course can have one too.

No question, case, flashcard or animation of Kafka changed.

## What was decided

- The casebook, the laboratory and the models stay in the folder of Kafka. They are code, but they tell the story of one course.
- The checks live in one program that goes through the folders. A new course is checked from the day its folder exists.
- The content checks have tests of their own now. They break a copy of the site and look at what the checks say.
- The brand in the header leads to the main page. Before, it led to the home of the course, which has its own link in the navigation.

## What failed and was changed

- With a data file missing, the checks stopped with an error of the program and did not name the file. A test showed it. Now they name what is missing or does not run, and leave the count of that course.
- The groups of the field guide stood in a grid, and a short group left a hole beside a long one. They stand in columns now.

## What was checked

All of it by hand with Chrome on the machine of the owner, against the site of before and the site after the change [PROVEN: a script run on 2026-12-25; it is not in the one command, which is T08].

- The 12 views of Kafka and its 17 cases have the same HTML as before the change, with the same saved state, in both languages: 58 comparisons, with the clock stopped and the same chance on both sides. The header, the navigation and the footer have the same texts too.
- A round was played on the site of before. Then the site was changed at the same address and in the same browser: `lagzero.v1` was read as it was, with its XP, its streak and its lag, and the main page drew its eight answers.
- The 12 old routes, and two with a case, land on their view of the Kafka course.
- Form A, answered right, gives 100% with a clock of 90 minutes, and the laboratory kit downloads.
- The Spring page has its 57 objectives in both languages, writes nothing in the browser, and a route that it does not have opens the guide.
- No page is wider than a window of 360 pixels. The language chosen on the main page holds in a course.
- The site opens from a clone with no server, old routes included.

## What was not checked

- The redirects of the real Worker. The static assets answer `kafka/index.html` with a redirect to the folder [PROVEN: https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/, 2026-12-25]. The test in the browser imitated it, and a test of the Worker shows that it passes a redirect on, but nothing was deployed.
- Browsers other than Chrome.
