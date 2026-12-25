# 0007. The content the project takes for Spring

- Status: accepted
- Date: 2026-12-25

## Context

Record [0006](0006-more-than-one-exam-each-one-a-course.md) adds the Spring course. Record [0003](0003-the-content-the-project-takes.md) says what the project takes for Kafka and what it leaves out, and what is taken for Spring has to be written before any of it enters the repository. The owner took this decision on 2026-12-25.

## Decision

The project takes:

- The facts and the objectives that Broadcom publishes about the exam. The objectives keep their numbers and are described in our own words.
- Written for this project, from the official documentation of the versions that the exam guide references: the bank of questions, the two practice exams, the flashcards and the animations. Those versions are Spring Framework 5.3, Spring Data 2021.0 and Spring Boot 2.5.

Three rules go with it:

- Every answer links to the scene of the Prumathe course "Spring from scratch" that explains it. So a section is written once the units that teach it are published.
- The two practice exams have 60 questions in 130 minutes each, like the real one, and stay apart from the bank.
- The field guide says what the exam guide says. What Broadcom does not publish is not filled in with an estimate.

It leaves out, of the repository and of the site:

- Any material of a paid course.
- Questions copied or reworded one by one from a bank that is sold.
- Questions of the real exam, from any source.
- The text of the exam guide, pasted.

## Reasons

- The exam has 60 questions in 130 minutes, a scaled passing score of 300 and references to those versions [PROVEN: https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide, 2026-12-25].
- It is in English, with single and multiple choice questions [PROVEN: https://www.broadcom.com/support/education/software/certification/exams/spring-pro-develop-exam, 2026-12-25].
- The guide gives no weight for a section and no percentage for the passing score [PROVEN: the same guide, read whole, 2026-12-25].
- A question written from a newer version could teach an answer that the exam takes as wrong [INFERRED: the guide tells the candidate to study the references of those versions].
- The two exams stay apart from the bank for the reason of record 0003: a question met in training is no longer a test of readiness.

## Rejected alternatives

- **The latest versions of Spring.** They are the ones to use at work, and not the ones the exam guide references.
- **Writing the whole bank now, and the links later.** Every answer would have to be opened again, and until then the reader would have an answer with nowhere to read about it.
- **Estimated weights for the sections.** They would look like a fact of the exam.
- **A bank that is sold, or questions remembered from the exam.** They belong to others, and they measure memory instead of preparation.

## Costs

- The Spring course has no questions until the first units of the Prumathe course are published.
- The course teaches versions that are not the latest ones, and it has to say so.
- With no published weights, the split of a random mock between sections is a choice of the project. T25 makes it.

## What would reverse it

Broadcom publishes a new exam guide with other versions or other sections, or retires the exam.
