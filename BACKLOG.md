# Backlog

Everything pending in Lag Zero lives here, with its owner (the rule "Everything pending has an owner"). This file is what rules.

- Updated: 2026-12-05
- Note: The page of the project is confirmed and the records 0001 to 0005 are accepted. The next card is the first under "Ready": the plan of the first version (T03). T05 is ready for the owner. No code of the system is written before T03 is done.
- Repository: https://github.com/andresdiegolanda/lag-zero

## How it works

Each `##` with the name of a column groups cards, and each `###` inside is a card. Moving a card is moving its block to another column and adding a line to its log. Inside a column, the order is the priority: the first card under "Ready" is the next one.

After every change the checker is run (`python tools/check.py`). It checks these rules:

- A card under "Ready" or "In progress" has all the cards it depends on under "Done".
- A card under "Blocked" depends on at least one card that is not done. Otherwise it goes under "Ready".
- A card under "Waiting" says for whom or for what it waits, and since when.
- A card under "Done" has all its stages and its list ticked.
- Every card has a type and an owner.
- One card is in progress at a time.

### Columns

| Column | What it means |
|---|---|
| Blocked | It waits for another card |
| Ready | It can be done now |
| In progress | Someone is doing it |
| Waiting | A decision, another person or some material |
| Done | Finished. It is not deleted |

### Types and stages

The stages are the fixed cycle of each type. The list is free. A stage that does not apply is ticked and says so: `- [x] Diagrams: none needed`.

| Type | Stages |
|---|---|
| Document | Draft; Grades and sources; Diagrams; Reread and checked |
| Decision | Context and alternatives; Sources checked; Written; Accepted |
| Component | Contract; Code; Tests; How it was made page |
| Tool | Written; Tried; Documented |
| Check | (no stages) |
| Management | (no stages) |

### Owners

| Owner | Who it is |
|---|---|
| development | The session that is working on the repository, run by a person or by an AI assistant |
| Andrés Landa | The owner of the project: decisions, accesses, keys and material that is not in the repository |

### How a card is written

```markdown
### T99 · Short title, with a verb
- Type: Document
- Owner: development
- Depends on: T02, T05 to T07
- Waiting for: (only under Waiting) whom or what
- Since: (only under Waiting) YYYY-MM-DD
- Last contact: (optional, under Waiting) YYYY-MM-DD
- Goes on without it: (optional, under Waiting) YYYY-MM-DD, and what is assumed from then on
- Detail: [path/to/document.md](path/to/document.md)

Free notes.

Stages:
- [x] Draft
- [ ] Grades and sources
- [ ] Diagrams
- [ ] Reread and checked

List:
- [ ] Something concrete to do

Log:
- YYYY-MM-DD: What happened.
```

## In progress


## Ready

### T03 · Write the plan of the first version
- Type: Document
- Owner: development
- Depends on: T01, T02

The first version cut into slices that work from end to end, with what is shown at the end of each one and how it is checked. Each slice becomes a card.

Stages:
- [ ] Draft
- [ ] Grades and sources
- [ ] Diagrams
- [ ] Reread and checked

Log:
- 2026-12-04: Created with the repository.
- 2026-12-05: T01 and T02 are done, so it is ready.

### T05 · Check the exam facts against the outline of Confluent
- Type: Check
- Owner: Andrés Landa

The outline of the exam is a PDF that a program is not allowed to read, so the owner reads it: https://assets.confluent.io/m/26d0f06b432e68e9/original/20250414-DS-Certified_Developer_Apache_Kafka.pdf. What `onboarding/project.md` assumes is corrected with what it says.

List:
- [ ] The six sections and the weight of each one
- [ ] The language of the exam
- [ ] What the outline leaves out
- [ ] Whether a pass mark is published

Log:
- 2026-12-04: Created by T01, which assumes these facts.


## Waiting


## Blocked


## Done

### T04 · Bootstrap the repository
- Type: Management
- Owner: development

List:
- [x] The structure of the method, created by the script of Project Boot 1.4.0
- [x] The checker in `tools/check.py`, ending with "All good"

Log:
- 2026-12-04: Done.

### T01 · Write what the project is
- Type: Document
- Owner: development
- Detail: [onboarding/project.md](onboarding/project.md)

With the owner: what it is, who it is for, what goes into the first version, what stays out and how we know it works. The last part matters most: it says what is measured, against what, and what result is enough.

Stages:
- [x] Draft
- [x] Grades and sources
- [x] Diagrams: none needed
- [x] Reread and checked

List:
- [x] Confirmed by the owner

Log:
- 2026-12-04: Created with the repository.
- 2026-12-04: Size: medium. Commit and push are not authorized yet. The page is written from the goals the owner gave, and waits for the owner to confirm it. Nothing is committed.
- 2026-12-05: The owner confirmed the page, with 85% on both exam forms as the threshold. Commit and push are authorized. Done.

### T02 · Write the first decisions
- Type: Decision
- Owner: development
- Detail: [docs/adr/README.md](docs/adr/README.md)

Each one a record with the status "proposed", shown to the owner one at a time: the stack, the pieces the project takes, how it is verified, and what stays out of the repository. Nothing about a product or a version is written from memory.

Stages:
- [x] Context and alternatives
- [x] Sources checked
- [x] Written
- [x] Accepted

Log:
- 2026-12-04: Created with the repository.
- 2026-12-04: Size: large. Commit and push are not authorized yet. Five records are written with the status "proposed": the stack, the login, the content, where the state lives and how the project is verified. Nothing is committed.
- 2026-12-05: The owner accepted the records 0001 to 0005. Commit and push are authorized. Done.
