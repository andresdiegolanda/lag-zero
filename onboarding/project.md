# Lag Zero

Lag Zero is a bilingual course to prepare for the Confluent Certified Developer for Apache Kafka exam, with cases, training, labs and practice exams.

## What it is

A website that one person uses to study for the exam, in Spanish or in English. It treats the exam as a Kafka topic: six partitions, one for each section of the exam, and one record for each question. A question that is mastered is a committed offset, and what is left to study is the lag. The goal is to sit the exam with the lag at zero.

It has five parts. The counts come from the data check of the working copy [PROVEN: the check counted 146 questions, 17 cases, two forms of 60 questions, 47 flashcards and 13 exercises, 2026-12-04].

- A casebook: 17 cases about one theatre, from the box office to the bank. Each case has evidence to read, a change to predict, a challenge and three check questions.
- Training: a bank of 146 questions in the six sections of the exam, played in rounds, with 47 flashcards of default values and nine interactive models.
- An exam room: two fixed forms of 60 questions and a random mock, each timed at 90 minutes.
- A laboratory bench: 13 exercises that run on a small local Kafka, with their files.
- A field guide: the objectives of the exam, field notes, a glossary and the primary references.

The questions and their options are in English. The interface and the explanations follow the language the reader chooses.

What this page says about the exam itself is an assumption until it is read in the outline of Confluent: six sections with their weights, questions in English [ASSUMED: T05]. Its length and its kinds of question are checked: 90 minutes, with multiple choice, matching and list order questions [PROVEN: https://www.confluent.io/es-mx/certification/, 2026-12-03].

## Who it is for

- The owner of the project, who prepares the exam and studies from more than one network. One of them is a corporate network that blocks some sites.
- After that, any developer who prepares the same exam and reads Spanish or English. The first version is not opened to them: entry is by invitation.

## What goes into the first version

- The site as it works in its working copy, moved to this repository: the casebook, the training, the exam room, the laboratory bench, the field guide, the map of the reference book and the time metrics.
- Both languages for everything except the questions and their options.
- An address on Cloudflare, behind a login by email with a one-time PIN ([0001](../docs/adr/0001-a-static-site-served-by-a-cloudflare-worker.md), [0002](../docs/adr/0002-access-by-email-with-a-one-time-pin.md)).
- Progress and time metrics kept in the browser, with a text backup to carry them by hand ([0004](../docs/adr/0004-progress-and-time-stay-in-the-browser.md)).
- The laboratory kit as a download.
- The one command checking the content and the pages ([0005](../docs/adr/0005-one-command-checks-the-content-the-worker-and-the-pages.md)).

## What stays out

- Accounts, progress shared between devices and any store on a server.
- An open site with no login.
- Material of third parties: no question bank that is sold, and nothing of the reference book beyond its section numbers ([0003](../docs/adr/0003-the-content-the-project-takes.md)).
- New content. The first version moves what exists. Growing the bank comes after it.

## How we know it works

Three things are measured.

1. **The content is whole.** Measured by the one command, against the counts of this page. Enough: no question, case, form, note or exercise lacks one of its two languages, and each exam form gives a full score when every answer is right.
2. **The site opens where it is needed.** Measured by opening the address from the corporate network of the owner and from a phone, and signing in with a PIN. Enough: both open, and an address that is not on the policy gets no entry.
3. **It prepares for the exam.** Measured by the owner: the two fixed forms, taken unseen and under the clock. Enough: 85% or more on both before the exam is booked. The pass mark of the exam is taken as not published [ASSUMED: T05], so this threshold is the project's own.
