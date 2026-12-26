# 0008. The share of each Spring section in a mock and in the bank

- Status: proposed
- Date: 2026-12-26

## Context

A random mock takes a number of questions from each section, and a bank has to have a size. In the Kafka course the weight of each section decides both. The Spring exam guide gives no weight, and record [0007](0007-the-content-the-project-takes-for-spring.md) leaves the split as a choice of the project. The content of the six sections is written at once by several writers, so the split is needed before they start. Until the owner accepts or rejects this record, the site works with it.

## Decision

The share of a section is in proportion to the number of objectives that the exam guide gives it. A group with no objectives of its own counts as one. The parts that are left over go to the largest remainders, and a tie goes to the section that comes first in the exam.

| Section | Objectives | In a mock, and in each fixed form | In the bank |
|---|---|---|---|
| Spring Core | 22 | 23 | 58 |
| Data Management | 9 | 10 | 24 |
| Spring MVC | 6 | 6 | 16 |
| Testing | 8 | 8 | 21 |
| Security | 3 | 3 | 8 |
| Spring Boot | 9 | 10 | 23 |
| Total | 57 | 60 | 150 |

- The two fixed forms have the same shares as a mock, so that the three are comparable.
- The readiness on the home of the course weighs each section by its share in a mock.
- The page says that the share is a choice of this site and not a fact of the exam.
- The numbers that the site uses are `mock` and `bank` in `site/spring/course.js`. The content checks work them out again from the objectives in `site/spring/data/guide.js` and fail when they differ.

## Reasons

- The guide gives no weight for a section [PROVEN: https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide, read whole on 2026-12-25 for record 0007].
- The number of objectives is the only published fact that says something about the size of a section [INFERRED: from the same guide, which gives the sections and their objectives and nothing else about them].
- With these shares a form of 60 questions can ask about each of the 57 objectives [PROVEN: in the table, no section has fewer questions in a form than objectives, 2026-12-26].
- 150 questions are two or three for each objective, near the 146 of the Kafka course [PROVEN: `site/kafka/course.js`, 2026-12-26].

## Rejected alternatives

- **The same number for each section.** Ten questions of Security, with three objectives, and ten of Spring Core, with 22.
- **Weights from forums or from courses that are sold.** They are memories of others, and they would look like a fact of the exam.
- **A bank with a minimum of ten questions in each section.** The boss of a section takes ten. It is simpler to let the boss of Security take its eight.

## Costs

- An objective is not a unit of size: a broad one counts as much as a narrow one, so the real exam can feel different.
- Security has 8 questions in the bank. They come up again soon.

## What would reverse it

Broadcom publishes the weight of each section, or the result of a real exam shows, section by section, that the shares are far off.
