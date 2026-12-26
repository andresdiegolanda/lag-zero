# How to write the content of the Spring course

This page is for whoever writes questions, flashcards or a practice exam of the Spring course. It is enough to do it with no other context. Several writers can work at once, because each one has files of their own. What the site promises is in [site-contract.md](site-contract.md), and what may enter the repository is in record [0007](adr/0007-the-content-the-project-takes-for-spring.md).

## Your files

You write two files of `site/spring/data/`, and no other. They exist, and since 2026-12-26 they are whole: from now on a question is written to take the place of another one, with the same number or the same place. In a part that is not whole, you add yours after the ones that are there.

| Part | Questions | Animations | What it holds |
|---|---|---|---|
| `core-a`, `core-b`, `core-c`, `data`, `mvc`, `testing`, `security`, `boot` | `q-<part>.js` | `v-<part>.js` | A part of the bank. Its section, its numbers and its groups of objectives are in `bank`, in `site/spring/course.js` |
| `form-a-1` to `form-a-4`, `form-b-1` to `form-b-4` | `q-<part>.js` | `v-<part>.js` | A quarter of a practice exam of 60 questions. Its places in the form, how many questions of each section it owes and its objectives are in `forms`, in `site/spring/course.js` |
| `cards` | `cards.js` | `v-cards.js` | The flashcards of all the sections: between 40 and 50, with some of every section |

You do not touch `course.js`, `index.html`, the backlog or the changelog, and you do not commit. Whoever joins the parts does that.

```mermaid
flowchart LR
    O[Pick an objective<br/>of the guide] --> S[Read its lesson in Prumathe<br/>and the official documentation]
    S --> Q[Write the question<br/>and its explanation]
    Q --> A[Draw its animation<br/>and its tip]
    A --> C[content-check --of part]
    C --> L[anim-look, and look<br/>at the pictures]
    L --> O
```

## What a good question is

- **It asks for a mechanism.** The reader has to work out what happens, and not to remember a phrase. "What happens to the payment?" is better than "What is rollbackFor?".
- **It has one situation,** in one to four sentences, with the data that is needed and nothing more. The page shows it as one paragraph, so code goes inside the sentence and is short.
- **Its wrong options are mistakes that people really make:** what another framework does, what an older version did, what the name of the annotation suggests. An option that nobody would choose is a gift.
- **It has one right reading.** Say the version, the defaults and who calls whom when the answer depends on them. If an expert can defend a second option, the question is wrong.
- **The right option does not show from outside.** It is not always the longest one, nor always the shortest one, nor the only one with a "because". A wrong option gets its reason too. The check fails when picking always by length gets more than 40% of a set, or 50% of a small one ([site-contract.md](site-contract.md)).
- **The options stand alone.** The page shuffles them: no "all of the above" and no "both of them" that points to other options.
- **It is yours.** It is written from the official documentation. It is never copied or reworded from a bank that is sold, from a paid course, from the real exam or from the questions of Prumathe.

The exam has two kinds of question, and both are used. Single choice, `t: "s"`, has four options and one answer. Multiple choice, `t: "m"`, has four to six options, two answers or more, and at least two wrong options; the question says how many to choose, in capitals: "Which TWO". Broadcom does not publish how many there are of each kind. Here about one in five is multiple choice, which is a choice of this site.

How they are shared:

- **In the bank,** every objective of the part has at least two questions, and the ones with more to understand have more. The numbers go in the order of the objectives, after the first two of each section, which came with the pilot. No two questions of the bank turn on the same fact.
- **In a form,** every objective of the part has at least one question. The two halves of Spring Core have different objectives, so they do not ask about the same thing: `form-a-1` has 1.1 to 1.3, 1.6.1 and 1.6.2, and `form-a-2` has 1.4, 1.5, 1.6.3 and 1.6.4. The same goes for form B. A form is taken unseen, so each of its questions turns on a fact that the reader has not been asked before: not in the bank, not in the other form and not in a flashcard. Another situation is not enough, because new names do not hide a known answer. The fact has to differ: another consequence of the same mechanism, or another case of the same rule. The check only fails when two questions have nearly the same text, so this is looked after by whoever writes and by whoever reviews (see "When several write at once").

## The versions, the sources and the grades

The exam references Spring Framework 5.3, Spring Boot 2.5 and Spring Data 2021.0. Spring Security is 5.5, the one that Spring Boot 2.5 manages [PROVEN: https://docs.spring.io/spring-boot/docs/2.5.15/reference/html/dependency-versions.html, 2026-12-26]. What a later version changed is not the answer here.

| What | Where |
|---|---|
| Spring Framework | `https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/` and `https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/` |
| Spring Boot | `https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/` and `https://docs.spring.io/spring-boot/docs/2.5.x/api/` |
| Spring Data JPA | `https://docs.spring.io/spring-data/jpa/docs/2.5.x/reference/html/` |
| Spring Security | `https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/` and `https://docs.spring.io/spring-security/site/docs/5.5.x/api/` |
| What they stand on | The official pages of JUnit 5, Mockito, Micrometer, Java, HTTP, Maven and Tomcat, each one for what is its own |

- **Nothing from memory.** Open the page and find the sentence that proves the right option and the one that proves each wrong option wrong. The `robots.txt` of docs.spring.io asks programs for one second between requests [PROVEN: https://docs.spring.io/robots.txt, 2026-12-26].
- `src` lists the pages, with the anchor of the section when it has one. The check refuses another version.
- The first lines of the file give the grade of all its facts: PROVEN, by the pages in `src`, with the date. Bring the date up to date if you read them on another day.
- What you deduced and no page says goes in a comment above the question: `// [INFERRED: what, and from what]`. Use it seldom. If the right option itself is a deduction that you cannot run or prove, leave the question out.

## A question, field by field

| Field | What it holds |
|---|---|
| `id` | Its section and its number, inside the numbers of the part. The progress of the reader is stored under it. A question of a form has none |
| `s` | The section: `K` Spring Core, `D` Data Management, `M` Spring MVC, `T` Testing, `S` Security, `B` Spring Boot |
| `obj` | The objective, with its number in `site/spring/data/guide.js` |
| `t` | `"s"` or `"m"` |
| `q`, `o` | The question and its options, in English only, as in the exam |
| `a` | The places of the right options, from 0. By custom the right ones go first |
| `e`, `x` | The explanation, in Spanish and in English |
| `p` | The scene of Prumathe that explains it, as `lesson/scene` |
| `v` | The name of its animation |
| `src` | The pages that prove it |

Single choice, as it is in `site/spring/data/q-data.js`:

```js
{ id: "D1", s: "D", obj: "2.2.3", t: "s",
  q: "pay() and record() are methods of two different beans, and each one has a plain @Transactional. pay() inserts a payment and calls record(), which inserts an audit row and then throws AuditException, which extends Exception. pay() catches it and ends normally. What is left in the database?",
  o: ["The payment and the audit row", "Neither row, and the caller of pay() gets an UnexpectedRollbackException", "Only the payment: the proxy of record() undoes the audit row", "Neither row, and the caller of pay() gets no exception"], a: [0],
  e: "Los dos métodos comparten una transacción. El proxy de record() solo la marca para rollback si la excepción es de las que deshacen, y una chequeada, por defecto, no lo es. Sin marca, el commit de pay() guarda todo. Con una RuntimeException no quedaría nada, y llegaría UnexpectedRollbackException.",
  x: "The two methods share one transaction. The proxy of record() only marks it for rollback if the exception is one of those that undo, and a checked one, by default, is not. With no mark, the commit of pay() saves everything. With a RuntimeException nothing would stay, and UnexpectedRollbackException would arrive.",
  p: "rollback/2", v: "d1-red-stamp", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#transaction-declarative-rolling-back", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#tx-propagation-required"] },
```

Multiple choice, as it is in `site/spring/data/q-mvc.js`:

```js
{ id: "M2", s: "M", obj: "3.2.1", t: "m",
  q: "A POST method that creates a member ends with: return ResponseEntity.created(location).build(). Which TWO things does the response carry?",
  o: ["The status 201", "A Location header with the address of the new member", "The new member, converted to JSON", "The status 200, because the request succeeded"], a: [0, 1],
  e: "created(location) arma una respuesta con el status CREATED, que es 201, y pone la dirección en el header Location. build() la termina sin body, así que el socio nuevo no viaja.",
  x: "created(location) builds a response with the status CREATED, which is 201, and puts the address in the Location header. build() ends it with no body, so the new member does not travel.",
  p: "other-verbs/1", v: "m2-deposit-slip", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/http/ResponseEntity.html"] },
```

A question of a form is the same with no `id`. It goes in `FORMS.A.push(...)` or `FORMS.B.push(...)`, and there are examples in `site/spring/data/q-form-a-2.js`, `q-form-a-3.js` and `q-form-a-4.js`.

The place of a question in the form is the first place of the part, and then the order of the file: in `form-a-3`, whose places are 24 to 39, the first question of the file is 24 and the second is 25. Add yours at the end, after the ones that are there, because the name of an animation carries the place. The order of the sections inside the file does not matter: the exam room shuffles the whole form.

## The explanation

Two or three sentences, under 60 words, that say why the right option is right and, when it helps, why the tempting one is not. Both languages say the same, and neither is a word for word translation of the other.

- The Spanish is from the Río de la Plata: "si querés", "usá", "tenés".
- **The terms of the exam stay in English in the Spanish text.** The list is in [site-contract.md](site-contract.md), under "What it promises": bean, scope, profile, properties, proxy, advice, pointcut, callback, propagation, rollback, controller, endpoint, slice test, auto-configuration and health indicator. The check knows the Spanish words that should not be there. The driver of a database is "driver". The names of classes and annotations are never translated.
- The English has no Spanish letter, and neither language has a long dash.
- The text is plain: no backticks and no HTML.

## The scene of Prumathe

Every answer links to the scene that explains it. The lessons and the titles of their scenes are in `site/spring/data/prumathe.js`. Which lesson teaches each objective:

| Objectives | Lessons |
|---|---|
| 1.1 to 1.3 | 1.1 `who-creates-objects`; 1.2.1 `bean-methods`; 1.2.2 `get-bean`; 1.2.3 and 1.2.4 `import-configuration`; 1.2.5 `scopes`; 1.3.1 `external-properties`; 1.3.2 `profiles`; 1.3.3 `spel` |
| 1.4 and 1.5 | 1.4.1 and 1.4.2 `component-scanning`, `autowired`; 1.4.3 `lifecycle-callbacks`; 1.4.4 `component-scanning`; 1.5.1 `bean-lifecycle`; 1.5.2 `post-processors`; 1.5.3 `proxies`; 1.5.4 `creation-order`; 1.5.5 `two-candidates` |
| 1.6 | 1.6.1 `why-aop`; 1.6.2 `first-aspect`; 1.6.3 `pointcuts`; 1.6.4 `advice-types` |
| 2.1 to 2.3 | 2.1.1 `jdbc-template`; 2.1.2 `jdbc-callbacks`; 2.1.3 `data-access-exceptions`; 2.2.1 `transactional`; 2.2.2 `propagation`; 2.2.3 `rollback`; 2.2.4 `test-transactions`; 2.3.1 `jpa-with-boot`; 2.3.2 `data-repositories` |
| 3.1 and 3.2 | 3.1.1 `web-application`; 3.1.2 `request-path`; 3.1.3 `get-controller`; 3.1.4 `package-and-deploy`; 3.2.1 `other-verbs`; 3.2.2 `rest-template` |
| 4.1 and 4.2 | 4.1.1 `junit-5`; 4.1.2 `context-tests`; 4.1.3 `test-profiles`; 4.1.4 `database-tests`; 4.2.1 `spring-boot-test`; 4.2.2 `boot-integration-tests`; 4.2.3 `mock-mvc`; 4.2.4 `test-slices` |
| 5.1 to 5.3 | 5.1 `security-basics`; 5.2 `authentication`, `authorize-requests`; 5.3 `method-security` |
| 6.1 to 6.3 | 6.1.1 `why-boot`; 6.1.2 `dependency-management`; 6.2.1 `boot-properties`; 6.2.2 `auto-configuration`; 6.2.3 `override-boot`; 6.3.1 `actuator`; 6.3.2 `secure-actuator`; 6.3.3 `custom-metrics`; 6.3.4 `health-indicators` |

**Open the lesson before you choose the scene.** Its source is `spring-from-scratch/src/lessons/NN-<lesson>.js` in the repository https://github.com/andresdiegolanda/prumathe, and on the machine of the owner that repository is in `D:\_claude\prumathe`. The `scenes` are at the top of the file, three calls to `F`, each one with its title, its steps and its rule. It is only read, never changed.

- The scene is the one that explains why the right option is right, and not the one with the same words in its title.
- When none teaches the exact point, it is the nearest one, and you say so when you hand back.
- When the lesson and the documentation disagree, the documentation of the version rules, and you say so too.

The examples of the course belong to a neighbourhood club, and yours match them: `Member`, `Fee`, `Payment` and `Booking`; the members Ana, Bruno and Carla; the roles `MEMBER`, `TREASURER` and `ADMIN`. An everyday scene of the same club (the bar, the court, the cloakroom) is good material for an animation.

## The animation and its tip

Every question has an animation of its own, that explains the mechanism in three to five steps. Its name starts with the question in small letters: `d1-` for D1, `fa24-` for the place 24 of form A and `fb24-` for the one of form B, `c-` for a flashcard. The rest of the name is free.

`D["name"] = [cut, step, step, ...]`. The first `cut` steps are the tip, which the reader can ask for before answering. A step is `[spanish, english, pieces]`, and the pieces are only what changes over the step before; `null` takes a piece away.

**The tip never gives the answer away.** It uses other data than the question, or an everyday scene that works in the same way. It has two steps or more. It names no option as the right one, and it stops before the consequence, usually with a question. The steps after it say what happens, and the last one ties it to Spring.

As it is in `site/spring/data/v-security.js`, for a question about who answers when a method with `@PreAuthorize` refuses a call:

```js
D["s2-reception"] = [2,
  ["El archivo del club está al fondo. Quien lo atiende no da explicaciones: si no te corresponde, dice que no. A la calle se sale siempre por la recepción.", "The archive of the club is at the back. Whoever runs it gives no explanations: if it is not for you, they say no. The way out to the street is always through the reception.", { g: B(240, 60, 150, 70, ["recepción", "reception"], "gold"), d: B(460, 60, 150, 70, ["archivo", "archive"], "", ["dice: no", "says: no"]), y: A(454, 95, 396, 95) }],
  ["Salen dos personas con el mismo no. Carla mostró su carnet al entrar. La otra no mostró nada. ¿Qué conviene decirle a cada una, para que sepa qué hacer?", "Two people come out with the same no. Carla showed her card on the way in. The other one showed nothing. What had better be said to each one, so that they know what to do?", { c: B(30, 35, 140, 50, "Carla", "hot", ["mostró el carnet", "showed the card"]), n: B(30, 105, 140, 50, ["alguien", "somebody"], "hot", ["no mostró nada", "showed nothing"]), x1: A(234, 80, 176, 62), x2: A(234, 112, 176, 128), ...Q("?", "hot", 200) }],
  ["A Carla, que eso no es para ella: volver a mostrar el carnet no cambia nada. A la otra persona, que primero diga quién es.", "To Carla, that this is not for her: showing the card again changes nothing. To the other person, to say first who they are.", { c: B(30, 35, 140, 50, "Carla", "bad", ["no es para vos", "not for you"]), n: B(30, 105, 140, 50, ["alguien", "somebody"], "bad", ["¿quién sos?", "who are you?"]), q: null }],
  ["El archivo es tu método, y la recepción es ExceptionTranslationFilter: recibe la misma excepción, mira quién llama y elige el status.", "The archive is your method, and the reception is ExceptionTranslationFilter: it receives the same exception, looks at who is calling and chooses the status.", { g: B(225, 60, 190, 70, "ExceptionTranslationFilter", "gold", ["mira quién llama", "looks at who calls"]), d: B(480, 60, 140, 70, ["tu método", "your method"], "", "@PreAuthorize"), y: A(474, 95, 421, 95), x1: A(219, 80, 176, 62), x2: A(219, 112, 176, 128), c: B(30, 35, 140, 50, "403", "ok", ["se sabe quién es", "known user"]), n: B(30, 105, 140, 50, "401", "ok", ["anónimo", "anonymous"]), ...Q("AccessDeniedException", "ok", 200) }],
];
```

The pieces come from `window.AK`, in `site/engine/anim.js`: take the ones you use in the first line of the function of your file. The drawing is 640 wide and 220 high. A text is one word for both languages, or `[spanish, english]`.

| Piece | What it draws |
|---|---|
| `B(x, y, w, h, name, cls, sub)` | A box, with its name and a second line. A letter of the name takes about 7.5, and one of the second line, 6 |
| `R(x, y, name, cls, w)` | A record: a small cell, 26 high and 36 wide unless `w` says otherwise. A letter takes about 7.5 |
| `L(x, y, w, h, cls)` | A frame that holds other pieces |
| `A(x1, y1, x2, y2, cls)` | An arrow |
| `X(x, y, name, cls, anchor)` | A loose text. With `"big hot"` it is large and coloured |
| `chain([...], { y, h })` | Boxes in a row joined by arrows, up to five: `b0`, `a0`, `b1` and so on. Each one is `[spanish, english, cls, sub]` |
| `tray(p, y, [...], { w, x, W })` | A frame, `l` and then `p`, with its records: `p0`, `p1` and so on. Each one is `"spanish\|english\|cls"` or a list |
| `opts([...], right, y, h)` | Candidates side by side: `m0`, `m1` and so on. `right` is `-1` until it can be told |
| `Q(text, cls, y)`, `H(text, cls, y)` | The large line below, piece `q`, and the one above, piece `h` |
| `card(picture, candidates, right, a, b, c)` | The whole animation of a flashcard, with `a`, `b` and `c` as `[spanish, english]` |

The classes are `ok` green, `bad` red, `hot` the one that matters now, `gold` the one that acts, `dim` out of the game and `off` missing. A piece keeps its name from step to step, and then it moves instead of appearing again.

## A flashcard

What has to be known by heart: a default value, what an annotation does, a scope, a propagation level, the name of a property. What has to be understood is a question. The key is short, the value fits in one line, and the note adds one fact. The progress is stored under the Spanish key, so a key does not change once the course is open.

As it is in `site/spring/data/cards.js`, with its animation in `site/spring/data/v-cards.js`:

```js
CARD({ key: ["scope de un bean, por defecto", "scope of a bean, by default"], value: ["singleton", "singleton"], s: "K",
  note: ["Una instancia por contenedor y por bean definition, para todos los que lo piden.", "One instance per container and per bean definition, for everybody who asks for it."],
  p: "scopes/1", v: "c-scope", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-singleton"] });
```

```js
D["c-scope"] = card(chain([["feeService", "feeService"], ["feeRepository", "feeRepository", "gold", ["¿cuántos?", "how many?"]], ["bookingService", "bookingService"]], { y: 40 }), ["prototype", "request", "session", "singleton"], 3,
  ["Un repositorio no guarda nada de quien lo llama: le da lo mismo atender a uno o a mil.", "A repository keeps nothing of whoever calls it: serving one or a thousand is the same to it."],
  ["La mayoría de los beans son así. ¿Qué conviene que pase si nadie dice nada?", "Most beans are like that. What had better happen if nobody says anything?"],
  ["Que haya uno solo y lo compartan todos: singleton.", "That there is only one and everybody shares it: singleton."]);
```

The tip of a flashcard is its first two steps: a reason to remember the value, and then the candidates, with the right one among them and not marked. The picture has to fit above 120.

## How to check it

From the root of the repository, with the name of your part:

```sh
node tools/content-check.mjs --of mvc
```

It reads only your two files and the shared ones, so what other writers have half done does not get in the way. It prints one line for each problem, and then what you have by objective. Run it after every few questions. The one command, `python tools/verify.py`, counts the whole site against `course.js`: while the parts are being joined it fails on the counts, and that is for whoever joins them.

Then the drawings, in a real browser:

```sh
node tools/anim-look.mjs spring/data/v-mvc.js --pictures
```

It says which text leaves its box or lies over another piece, and leaves the pictures in `tmp/anim/`. **Look at them:** a program does not know whether a drawing is understood. It needs Chrome, and `NODE_PATH` with a folder that has `puppeteer-core`. On the machine of the owner, in PowerShell: `$env:NODE_PATH='D:\_claude\prumathe\tmp\herramientas-node\node_modules'`.

Files are UTF-8 with no BOM and with LF. Nothing has a long dash.

Before you hand back, read each question again as somebody who wants to prove it wrong: is there a second right option, does the tip say too much, does the scene explain this answer?

## When several write at once

Two writers who do not see each other choose the same fact: the first idea about an objective is the same for both. It happened when the content was written, and again when it was rewritten ([../reviews/2026-12-26.md](../reviews/2026-12-26.md)). So:

- **Before writing,** each writer has the list of the facts that are taken, by objective: the bank, the two forms, the flashcards and the checks of the Prumathe lessons. Whoever shares out the work gives each question its fact, and not only its objective.
- **The explanations count too.** The reader sees the explanation and the animation of a question after training it. If they say in passing what a question of a form asks, that question is known.
- **After writing, one reading of the whole for repeats comes first,** and the review of each part comes after it. The other way round, parts are reviewed that then have to be written again.
- **After each round of changes, that reading is made again,** over what changed against everything else.

## What to hand back

- The two files of your part, with the check passing and the pictures looked at.
- How many questions there are by objective, and how many are multiple choice.
- Each INFERRED fact, and why it stays.
- The questions whose scene is only the nearest one, and what the course does not teach.
- What in the lesson or in the exam guide contradicts the documentation.
- What you could not check.

Whoever joins the parts brings `counts` in `site/spring/course.js` up to date, with `unfinished` while a form is not whole, runs the one command, and writes the changelog and the card.
