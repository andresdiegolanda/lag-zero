# 0003. The content the project takes, and what it leaves out

- Status: proposed
- Date: 2026-12-04

## Context

The course joins material from three origins, each with its own owner and its own terms. What is taken from each one has to be written before any of it enters the repository.

## Decision

The project takes:

- From the course "Kafka Developer Certification" of Prumathe, by the owner of this project: the casebook, the laboratory kit, the two exam forms, the check questions, the field notes and the glossary. The English text stays as it is. The Spanish text is written for this project.
- Written for this project from the official documentation of Apache Kafka 4.3.1: the bank of 146 questions, the flashcards and the interactive models.
- From the reference book "Kafka Streams in Action", second edition: its section numbers, as a reading guide. No text, figure, listing or example of the book.

It leaves out, of the repository and of the site:

- The file of the book, and any material of a paid course.
- Questions copied or reworded one by one from a bank that is sold.
- The progress of any reader, and personal data.
- Keys and passwords.

Two baselines stand side by side. The casebook and the laboratory use Kafka 4.1, and the image of the laboratory is 4.1.2. The bank and the flashcards were checked against 4.3.1. A card brings both to one version after the first version.

## Reasons

- The course of Prumathe carries the MIT license, in the name of the owner of this project [PROVEN: the file `LICENSE` of the course, 2026-12-04].
- The terms of use of Udemy forbid reproducing its content and making works derived from it [PROVEN: https://www.udemy.com/terms/terms-of-use/, 2026-12-03].
- A section number sends the reader to the book and copies nothing of it [INFERRED: a number is a reference, with none of the text].
- The two exam forms stay apart from the training bank, so that they are still unseen at the final rehearsal [INFERRED: a question met in training is no longer a test of readiness].

## Rejected alternatives

- **Text or examples of the book.** They are under copyright.
- **The two exam forms merged into the bank.** The bank would grow by 120 questions, and the rehearsal would be lost.
- **Waiting for one Kafka version before publishing.** The first version moves what exists. The difference is written in the site and in this record.

## Costs

- Two Kafka baselines until the card that joins them is done.
- The Spanish text of the casebook has one writer, and no second reader yet.

## What would reverse it

The license of one of the origins changes, or the owner of an origin asks for its removal.
