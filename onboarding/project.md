# Lag Zero

Lag Zero is a bilingual place to prepare for certification exams, one course for each exam, with cases, training, labs and practice exams.

## What it is

A website that one person uses to study for an exam, in Spanish or in English. Its main page lets the reader choose the course. It holds everything that is specific to the preparation of an exam. The concepts of each subject are taught in the courses of Prumathe, and the answers link there ([0006](../docs/adr/0006-more-than-one-exam-each-one-a-course.md)).

It treats each exam as a Kafka topic: one partition for each section of the exam, and one record for each question. A question that is mastered is a committed offset, and what is left to study is the lag. The goal is to sit the exam with the lag at zero.

## The courses

| Course | Exam | State |
|---|---|---|
| Kafka, in `site/kafka/` | Confluent Certified Developer for Apache Kafka | Complete |
| Spring, in `site/spring/` | Spring Professional Develop, 2V0-72.22, of Broadcom | In preparation: its content is written and reviewed, and two choices of the project wait for the owner (T26) |

How much each course has is written in its `course.js`, `site/kafka/course.js` and `site/spring/course.js`, and nowhere else. The one command counts the content against it.

The questions and their options are in English. The interface and the explanations follow the language the reader chooses.

### The Kafka course

It has five parts.

- A casebook about one theatre, from the box office to the bank. Each case has evidence to read, a change to predict, a challenge and three check questions.
- Training: a bank of questions in the six sections of the exam, played in rounds, with flashcards of default values and interactive models.
- An exam room: two fixed forms and a random mock, each timed like the exam.
- A laboratory bench: exercises that run on a small local Kafka, with their files.
- A field guide: the objectives of the exam, field notes, a glossary and the primary references.

What the course says about the exam is an assumption until it is read in the outline of Confluent: six sections with their weights [ASSUMED: T05]. Its language is English [PROVEN: https://www.confluent.io/certification/, 2026-12-25]. Its length and its kinds of question are checked: 90 minutes, with multiple choice, matching and list order questions [PROVEN: https://www.confluent.io/es-mx/certification/, 2026-12-03].

### The Spring course

Its field guide has the facts of the exam and its six sections with their objectives. It has its training, with a bank of questions, an exam room with two practice exams, and flashcards. They follow record [0007](../docs/adr/0007-the-content-the-project-takes-for-spring.md) and the guide in [../docs/how-to-write-spring-content.md](../docs/how-to-write-spring-content.md), and what their review found is in [../reviews/2026-12-26.md](../reviews/2026-12-26.md). What is left is to open the course (T25).

The exam has 60 questions in 130 minutes, with a scaled passing score of 300 [PROVEN: https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide, 2026-12-25]. The rest of its facts are in `site/spring/data/guide.js`, with their sources.

## Who it is for

- The owner of the project, who prepares the exams and studies from more than one network. One of them is a corporate network that blocks some sites.
- After that, any developer who prepares one of these exams and reads Spanish or English. The first version is not opened to them: entry is by invitation.

## What goes into the first version

- The Kafka course as it worked in its working copy, moved to this repository: the casebook, the training, the exam room, the laboratory bench, the field guide, the map of the reference book and the time metrics.
- Both languages for everything except the questions and their options.
- An address on Cloudflare, behind a login by email with a one-time PIN ([0001](../docs/adr/0001-a-static-site-served-by-a-cloudflare-worker.md), [0002](../docs/adr/0002-access-by-email-with-a-one-time-pin.md)).
- Progress and time metrics kept in the browser, with a text backup to carry them by hand ([0004](../docs/adr/0004-progress-and-time-stay-in-the-browser.md)).
- The laboratory kit as a download.
- The one command checking the content and the pages ([0005](../docs/adr/0005-one-command-checks-the-content-the-worker-and-the-pages.md)).
- The main page, and the Spring course in preparation ([0006](../docs/adr/0006-more-than-one-exam-each-one-a-course.md)).

## What stays out

- Accounts, progress shared between devices and any store on a server.
- An open site with no login.
- Material of third parties: no question bank that is sold, nothing of a paid course, no question of a real exam, and nothing of the reference book beyond its section numbers ([0003](../docs/adr/0003-the-content-the-project-takes.md), [0007](../docs/adr/0007-the-content-the-project-takes-for-spring.md)).
- The teaching of the concepts from the ground up. That is Prumathe.

## How we know it works

Three things are measured.

1. **The content is whole.** Measured by the one command, for each course, against the counts of its `course.js`. Enough: no question, case, form, note, exercise or objective lacks one of its two languages, and each exam form gives a full score when every answer is right. A course in preparation is counted against what it has today.
2. **The site opens where it is needed.** Measured by opening the address from the corporate network of the owner and from a phone, and signing in with a PIN. Enough: both open, and an address that is not on the policy gets no entry.
3. **It prepares for the exam.** Measured by the owner, for each course that is complete: its two fixed forms, taken unseen and under the clock. Enough: 85% or more on both before the exam is booked. The pass mark of the Kafka exam is taken as not published [ASSUMED: T05], and the one of Spring is a scaled score with no percentage, so this threshold is the project's own.
