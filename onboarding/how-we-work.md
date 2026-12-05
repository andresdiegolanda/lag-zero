# How we work

The rules are in the [README](../README.md), each with its name. This page says how they are followed in a working session, whether a person or an AI assistant runs it.

## Who does what

- **The owner** decides: accepts or rejects a record, authorizes commit and push, and decides each finding of a review.
- **The builder** runs the working sessions, as this page says. It is a person or an AI assistant.
- **The reviewer** is an AI assistant that did not build what it reads, on another model than the builder's. It runs the review of every week and writes only its report ([reviews/README.md](../reviews/README.md)).

An assistant is named by its role (the rule "Roles, not products"). No page of this folder, of the backlog, of the reviews or of the tools names the product behind it, and no file or folder carries its name.

## The cycle of a session

```mermaid
flowchart TD
    A[Read onboarding/] --> B[Take the first Ready card<br/>and say its size]
    B --> C{Does it touch a product,<br/>an API or a source?}
    C -- Yes --> D[Check the official documentation:<br/>URL and date]
    C -- No --> E
    D --> E[Write the document or the record,<br/>and then the code]
    E --> F[Read it again and check the change]
    F --> G[What its size asks for:<br/>changelog, card, page or record]
    G --> H[Run the one command]
    H -- Fails --> E
    H -- Passes --> I{Are commit and push<br/>authorized for the task?}
    I -- Yes --> J[Commit and push]
    I -- No --> K[Hand over and ask for them]
```

## When a session starts

1. Bring the latest version of the repository.
2. Read the `onboarding/` folder in the order of its [README](README.md).
3. Take the card in the [backlog](../BACKLOG.md). If one is under "In progress", it is that one: another session left it there, its log says where it stopped, and no other card is started. If the log does not say, the owner is asked before the card is touched. Otherwise it is the first card under "Ready", unless there is a reason for another. If what has to be done is not in the backlog, the card is added first, with its owner. A small change is the exception: it has no card (see "The size of a change").
4. Say its size (see "The size of a change") and ask the owner whether the task includes commit and push when it ends.
5. Move its block to "In progress" and note the size and, if there is one, the authorization in its log.

## While it works

### Grades of evidence

Every technical claim carries its grade in square brackets, at the end of the sentence or of the point:

- `[PROVEN: <URL or check>, <date>]`: it is verified. The source is the official documentation, with its URL, or a check that was run and is described: a command and what it answered.
- `[INFERRED: <from what>]`: it is deduced from something verified, and was not checked directly.
- `[ASSUMED: <card>]`: it is a working assumption. It names the card of the backlog that verifies it, as in `[ASSUMED: T12]`, and the checker fails when the card is missing.

When a whole section has the same grade and the same source, it is said once at the top of the section. A measurement also says where it was measured and how, and it is repeated before it is written down: one run is not a figure.

### Nothing from memory

What is said about a product, an API or an outside source is checked against its official documentation before it is written, and the URL and the date are noted. What was known from before does not count as a source. Before a site is queried by a program, its terms of use and its robots.txt are read.

### Decisions

Every significant decision is a record under `docs/adr/`, named `NNNN-short-title.md`, with the next number and its row in the index of [`docs/adr/README.md`](../docs/adr/README.md). Each record has these sections:

```markdown
# NNNN. Title

- Status: proposed | accepted | replaced by NNNN
- Date: YYYY-MM-DD

## Context
What the problem is and what conditions it.

## Decision
What was decided.

## Reasons
Why, with grades of evidence.

## Rejected alternatives
Each one with its reason.

## Costs
What is paid for this decision.

## What would reverse it
The concrete sign that would force a review.
```

There is no other register of decisions. An accepted record is not edited: if the decision changes, a new record replaces it and the old one becomes "replaced by". A correction that leaves the decision as it was is made in place and noted in the changelog. A decision is proposed as a record with the status "proposed", and the owner accepts it or rejects it. The code does not come before that.

### The size of a change

| Size | What it is | What it carries |
|---|---|---|
| Small | A fix, a text, a configuration value. It changes no contract, decision or design. | A commit and a line in `CHANGELOG.md`. It has no card. |
| Medium | A new component, or a change of behaviour within what is decided. | The above, plus its card with its stages and its "how it was made" page. |
| Large | It changes a decision, a contract or the way of working. | The above, plus an accepted record before the code. |

The same ritual for everything makes small things expensive: that is why the size is said at the start, and the owner can change it. A small change that the owner asks for is authorized by the request: it is committed and pushed. One that a session finds on its own is proposed first.

### Where each thing goes

- **One place per fact.** A figure, a value or a decision lives in one document, and the others link to it without repeating it. The changelog, the records and the log of the cards are history: they tell what happened, with the figures of their day.
- **Nothing is deleted.** What is no longer used moves to `obsolete/`, with a line in its index: what it was, when it moved, why and what replaces it.
- **When a file moves, every link that points to it is corrected,** in the changelog and in the logs of the cards too. The words of the entry stay as they were: that is not rewriting history.
- **What is generated is not edited.** The source is changed and it is generated again. Nor is it versioned, unless the project needs it already generated: a page that has to open in any clone with no step before it, or an image that a Markdown file shows. What is versioned on purpose is named here, with why, and the one command checks it against its source and fails when they differ.
- **What is temporary goes in `tmp/`,** which is not versioned: patches, logs, screenshots, scripts for one use. What is learned or decided goes to the repository.
- **Nothing sensitive.** Keys go in a `.env` that is not versioned and that no session opens. Personal data and material of other projects stay out.

### Style

- English everywhere: documents, names of files and folders, commit messages and code.
- Plain words and short sentences, with no long dashes. The checker fails on one. A sentence is cut with a colon, a comma, a full stop or brackets.
- A diagram goes where a drawing explains better than words. A page that needs none closes that stage of its card as `- [x] Diagrams: none needed`.
- A rule is cited by its name, in quotes: the rule "One place per fact".
- A technical term is explained the first time it appears in a document, or it is in the [glossary](glossary.md).
- A file is named with its path from the root of the repository, in backticks: `onboarding/how-we-work.md`, not "the page about how we work".
- Versioned documents describe decisions and goals of the project, not conversations among those who work on it.

### Reading again and the one command

After every write the file is read again and the change is checked. Before anything is handed over, the one command is run:

```sh
python tools/verify.py
```

It has to end with "All good". It runs the checker of the repository and then the checks of the system, in the order of [record 0005](../docs/adr/0005-one-command-checks-the-content-the-worker-and-the-pages.md). If a step fails, it says which one and where, and ends with code 1. What each step checks is in [tools/README.md](../tools/README.md).

The one command is one Python program, `tools/verify.py`. It is never a shell script: with Windows line endings a shell script can end well without having checked anything. For the same reason every text file has LF on every machine, which `.gitattributes` sets.

GitHub runs the same command again after every push to `main`, with the workflow in `.github/workflows/check.yml`. It is the same control on a clean machine, and not another one. It writes nothing to the repository: the result is the mark beside the commit, and when it fails GitHub tells the owner.

## When a session ends

What a change carries depends on its size. What applies from this list:

1. A short entry in the [CHANGELOG](../CHANGELOG.md): what changed, where, and the link to the document that holds the reason.
2. The [backlog](../BACKLOG.md) up to date: the card in its column, with its stages, its list and its log, and a new card for each thing that was left pending.
3. If a significant decision was taken, its record.
4. If the work taught something that contradicts a document, the document is corrected (the rule "Documentation first").
5. The note at the top of the backlog up to date: it is the one place where the state of the project is written.
6. If the session stops before its card is done, a line in the log of the card: what is done, what is left and what is not committed.

### Commits

- The latest version is brought before every commit, only by fast-forward: `git pull --ff-only`. If that cannot be done, another session has pushed something that does not fit: the session stops and tells the owner.
- Commit and push are authorized by task: when it starts, the owner says whether the task includes them, and it is noted in the log of its card. With that authorization, the session commits and pushes when it ends, without asking again. Without it, no commit and no push are made.
- Small, with one reason each. The first line says what changed and, if it is needed, a body says why or links the document that holds the reason.
- A commit made by an AI assistant ends with one line that says so, by role: `Written-by: AI assistant, as builder`, or `as reviewer`. It names no product. A repository that is a delivery for a third party decides this before its first commit, in a record.
- What is pushed is exactly what was checked. If the work is done in one copy and pushed from another, the two are compared before the push.

### Before something is called done

- The one command passed on the very thing that is handed over.
- Before a delivery or a version, it is run from a new clone on a second machine. What fails there and not on the first one is a defect or a requirement that was not written. The second machine is another operating system, with nothing carried over from the first: a runner of GitHub Actions, a session in the cloud, WSL or a container count, and another folder on the same system does not.
- A version is marked with an annotated tag. Its message says on which commit the check was run, where, with which versions and with what result, and what could not be run.
- The review of every week is made by the reviewer, with no list to follow, and before a version or a delivery it is run again. It leaves a report of at most seven findings, and the owner decides each one ([reviews/README.md](../reviews/README.md)). Each finding is checked against the code before anything is done about it.
- A milestone that needs more gets a review on request, by someone without the context of who built it, with a written request that says what to look at and what to hand back. How many passes are made is decided before the first one, because every fix opens another round.

## How the owner is told

- **Short.** The conversation carries what the owner has to decide or to do. The detail goes to the repository and is named by its path.
- **With steps to go on.** A reply that carries out a request ends with at least two steps that the work could take next, each one with a letter and a line or two. The reply weighs them and says which one it recommends, and why. The owner answers with a letter or with something else, and nothing waits for that answer. A step that is not taken and still has to be done is a card in the backlog. A reply that only answers a question may end with no steps.
- **With paths to choose, when there is a decision ahead.** Two or three paths to accept or to reject, each with what it costs. They are that same list: they carry the letters, and the recommended one is named with its reason.
- **With three lines for a medium or a large change:** what is approved, what a revert would not undo and which check covers it.
- **With what was not done.** What was not verified is said, and so is what was done beyond what was asked. If something that was stated turned out to be false, the document is corrected and the owner is told.

## Working environment

- The repository: https://github.com/andresdiegolanda/lag-zero. The main branch is `main`.
- Git and Python 3 are needed to work on the documents, and nothing else: the checker uses only what Python brings. On some systems the command is `python3`. What the system of the project needs is added here when it exists, with how to prove that it works.
- Node.js and npm are needed for the content checks and for the tests of the Worker. `node --version` proves that Node.js is there. After cloning, `npm ci --omit=dev` in the root brings the one package the tests need, and the one command says so when it is missing. The one command passes with Node.js 22 on Linux and with Node.js 24 on Windows [PROVEN: `python tools/verify.py` with Node.js 22.23.5 on the machine of the session, and with Node.js 24.11.0 and Python 3.14.0 on the machine of the owner, 2026-12-05].
- On the machine of the owner, npm does not trust the certificate it gets from the registry and fails with `UNABLE_TO_VERIFY_LEAF_SIGNATURE`. It works when Node.js reads the certificates of the system. In PowerShell: `$env:NODE_OPTIONS='--use-system-ca'; npm ci --omit=dev` [PROVEN: npm 11.6.1 with Node.js 24.11.0 on the machine of the owner, 2026-12-05]. The check of certificates of npm is never turned off.
- Wrangler, the program that deploys, is not needed to work or to push: Cloudflare runs it after a push to `main`, from T09 on. `npm ci` brings it for a local run.
- The project was started on 2026-12-04 with Project Boot 1.4.0, the method these rules come from.
