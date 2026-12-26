# 0009. The pass line of the Spring course

- Status: proposed
- Date: 2026-12-26

## Context

The exam room says after each exam whether the reader is over a line, and marks the sections that are under it. The Spring exam is passed with a scaled score of 300, and Broadcom does not publish what percentage of right answers that is (record [0007](0007-the-content-the-project-takes-for-spring.md)). The site still needs a line. Until the owner accepts or rejects this record, the site works with it.

## Decision

The line of the Spring course is 70% of right answers, the same as in the Kafka course. It is a line of this site: the page says so beside every result, with the 300 points and with what is not published.

- The line is `exam.line` in `site/spring/course.js`, and its explanation is `exam.lineNote`.
- What decides whether to book the exam does not change: 85% or more on both fixed forms, as `onboarding/project.md` says.
- A mock with fewer than 60 questions, while the bank is being written, is not compared with the line.

## Reasons

- The guide gives a scaled score and no percentage [PROVEN: https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide, 2026-12-25].
- No published fact supports one number over another [INFERRED: from the same guide]. One line for every course is easier to read than two that differ for no reason.
- The margin of 15 points up to 85% covers the doubt about where the real line is [INFERRED: a reader who books at 85% passes with any real line up to that value, if the questions are of a similar difficulty].

## Rejected alternatives

- **A percentage worked out from the 300 points.** A scaled score is not a percentage, and the page would be guessing a fact of the exam.
- **85% as the only line.** It would say "not yet" to a result that is a real step, and the two numbers have different jobs: one says that a section is weak, the other that it is time to book.
- **No line.** The reader would not know which sections to go back to.

## Costs

- The number can be read as the one of the exam, although the page says that it is not.

## What would reverse it

Broadcom publishes the percentage, or a reader over the line on both forms fails the real exam.
