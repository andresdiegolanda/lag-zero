// The tests of the content checks. Run by tools/verify.py, with node --test.
// Each one breaks a copy of site/ in one way, and the checks have to say so. The copies go to the temporary folder of the system.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

function check(breakIt = () => {}, ...more) {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), "lag-zero-"));
  try {
    fs.cpSync(path.join(ROOT, "site"), site, { recursive: true });
    const at = file => path.join(site, file);
    breakIt({
      change: (file, from, to) => { const text = fs.readFileSync(at(file), "utf8"); assert.ok(from instanceof RegExp ? from.test(text) : text.includes(from), file + " has " + from); fs.writeFileSync(at(file), text.replace(from, to)); },
      append: (file, text) => fs.appendFileSync(at(file), text),
      remove: file => fs.rmSync(at(file)),
      add: (file, text) => { fs.mkdirSync(path.dirname(at(file)), { recursive: true }); fs.writeFileSync(at(file), text); },
    });
    const run = spawnSync(process.execPath, [path.join(ROOT, "tools/content-check.mjs"), site, ...more], { encoding: "utf8" });
    return { code: run.status, text: run.stdout + run.stderr };
  } finally { fs.rmSync(site, { recursive: true, force: true }); }
}
const fails = (name, breakIt, says, ...more) => test(name, () => { const { code, text } = check(breakIt, ...more); assert.equal(code, 1, text); assert.match(text, says); });

test("the site as it is passes, with every course", () => { const { code, text } = check(); assert.equal(code, 0, text); assert.match(text, /Apache Kafka \(.*Spring(, in preparation)? \(/); });

fails("a course page that loads a data file that does not exist", s => s.remove("kafka/data/v-fund.js"), /site\/kafka: index\.html loads kafka\/data\/v-fund\.js, which does not exist/);
fails("the same, in the other course", s => s.remove("spring/data/guide.js"), /site\/spring: index\.html loads spring\/data\/guide\.js, which does not exist/);
fails("a data file that no course page loads", s => s.add("spring/data/q-core.js", "window.KQ = [];\n"), /site\/spring: no script tag in its index\.html loads spring\/data\/q-core\.js/);
fails("a course that the main page does not list", s => s.change("index.html", '<script src="spring/course.js"></script>\n', ""), /site\/index\.html: it does not list the course spring/);
fails("a course with no page", s => s.add("other/course.js", "window.COURSE = {};\n"), /site\/other: its index\.html is missing/);
fails("two courses with the same storage key", s => s.change("spring/course.js", '"lagzero.spring.v1"', '"lagzero.v1"'), /two storage keys are the same/);
fails("a course on the key of the language", s => s.change("spring/course.js", '"lagzero.spring.time.v1"', '"lagzero.lang"'), /two storage keys are the same/);
fails("the Kafka progress under another key", s => s.change("kafka/course.js", 'state: "lagzero.v1"', 'state: "lagzero.kafka.v1"'), /site\/kafka\/course\.js: keys\.state is not lagzero\.v1/);
fails("the Kafka time under another key", s => s.change("kafka/course.js", 'time: "lagzero.time.v1"', 'time: "lagzero.kafka.time.v1"'), /site\/kafka\/course\.js: keys\.time is not lagzero\.time\.v1/);
fails("a part with no content", s => s.change("spring/course.js", /parts: \[/, 'parts: ["labs", '), /site\/spring: course\.js lists the part labs, and it has no content/);
fails("a count that is not the one of course.js", s => s.change("kafka/course.js", "questions: 146", "questions: 147"), /site\/kafka: questions: 146, and course\.js says 147/);
fails("an objective that lacks a language", s => s.change("spring/data/guide.js", '"Write tests with JUnit 5"', '""'), /site\/spring: the guide, objective 4\.1\.1: it needs its two languages/);
// The right option shows from outside when it is nearly always the longest one, or the shortest one.
const MORE = " and some more words that make this option longer than the other ones";
fails("a bank whose right options are the longest ones", s => s.append("kafka/data/q-streams-test.js", `;KQ.forEach(q => { if (q.t === "s") q.o[q.a[0]] += "${MORE}"; });\n`), /site\/kafka: the bank: picking the longest option gets 100% of the single choice questions, and the limit is 40%/);
fails("one section whose right options are the longest ones", s => s.append("kafka/data/q-streams-test.js", `;KQ.forEach(q => { if (q.t === "s" && q.s === "T") q.o[q.a[0]] += "${MORE}"; });\n`), /site\/kafka: the bank, section T: picking the longest option gets 100%/);
fails("a form whose right options are the shortest ones", s => s.append("spring/data/q-form-b-4.js", `;FORMS.B.forEach(q => { q.o = q.o.map((x, i) => q.a.includes(i) ? x : x + "${MORE}"); });\n`), /site\/spring: form B: picking the shortest option gets \d+%/);
fails("the same in a form of Kafka", s => s.append("kafka/data/c-exam-a.js", `;EXAM_A = EXAM_A.split("\\n").map(r => { const f = r.split("|"); f[2] += "${MORE}"; return f.join("|"); }).join("\\n");\n`), /site\/kafka: form A: picking the longest option gets 100%/);
fails("the same in the check questions of the cases", s => s.append("kafka/data/c-recall.js", `;Object.values(RECALL.quiz).flat().forEach(q => { q.options[q.correct] += "${MORE}"; });\n`), /site\/kafka: the check questions: picking the longest option gets \d+%/);
// The bank of Spring is written in parts, by several writers at once. Each test breaks what one of them can get wrong without seeing the others.
// The content grows and is corrected, so a test does not look for its words nor count it: it adds a line of code at the end of a file, which breaks
// what that file has just made. M1, M2, K2 and B2 are there from the first day, and so is a question in the third part of form A.
const MVC = "spring/data/q-mvc.js", FORM = "spring/data/q-form-a-3.js";
const at = (id, code) => `;(q => { ${code} })(KQ.find(q => q.id === "${id}"));\n`, last = code => `;(q => { ${code} })(FORMS.A.at(-1));\n`;
fails("a question with no scene of Prumathe", s => s.append(MVC, at("M1", "delete q.p;")), /q-mvc\.js, M1 .*: no p\n/);
fails("a scene that the list of Prumathe does not have", s => s.append(MVC, at("M1", `q.p = "get-controller/4";`)), /q-mvc\.js, M1 .*it does not name a scene of Prumathe that explains it \(get-controller\/4\)/);
fails("a section whose count is not the one of course.js", s => s.change("spring/course.js", /M: \d+,/, "M: 99,"), /site\/spring: questions of section M: \d+, and course\.js says 99/);
fails("a question of a form that is also in the bank", s => s.append(FORM, `FORMS.A.push({ ...KQ.find(q => q.id === "M1"), id: undefined });\n`), /q-form-a-3\.js, question \d+ .*: it is nearly the same question as q-mvc\.js, M1/);
fails("a form without its 60 questions", s => s.append(FORM, "FORMS.A.pop();\n"), /form A: it has \d+ questions, and course\.js says \d+/);
fails("an open course whose bank and forms are not whole", s => { s.change("spring/course.js", /open: (true|false),\n  name/, "open: true,\n  name"); s.append(MVC, "KQ.pop();\n"); s.append(FORM, "FORMS.A.pop();\n"); }, /q-mvc\.js: it has \d+ questions of the 16 planned, and the course is open[^]*form A: it has \d+ questions/);
fails("the number of a question of another file", s => s.append(MVC, at("M2", `q.id = "M17";`)), /q-mvc\.js, M17 .*: this file has the questions M1 to M16/);
fails("the same number twice", s => s.append(MVC, at("M2", `q.id = "M1";`)), /the id M1 is repeated/);
fails("an objective of another section", s => s.append(MVC, at("M1", `q.obj = "2.1.1";`)), /q-mvc\.js, M1 .*: section M has no objective 2\.1\.1 in the guide/);
fails("a source of another version", s => s.append(MVC, at("M1", `q.src = ["https://docs.spring.io/spring-framework/docs/6.1.x/reference/html/web.html"];`)), /q-mvc\.js, M1 .*: its source is not the official documentation of the versions of the exam/);
fails("a question with no source", s => s.append(MVC, at("M1", "delete q.src;")), /q-mvc\.js, M1 .*: no src/);
fails("a term of the exam in Spanish", s => s.append(MVC, at("M2", `q.e += " El controlador no lo manda.";`)), /q-mvc\.js, M2 .*its Spanish says "controlador"/);
fails("a multiple choice question that does not say how many", s => s.append(MVC, at("M2", `q.t = "m"; q.a = [0, 1]; q.q = "Which things does the response carry?";`)), /q-mvc\.js, M2 .*: the question does not say how many to choose, TWO/);
fails("a tip that says the answer", s => s.append("spring/data/v-boot.js", at("B2", "ANIM[q.v][1][1] += q.o[q.a[0]] = `The right option`;")), /q-boot\.js, B2 .*: the tip of its animation says the answer/);
fails("two animations with one name", s => s.append("spring/data/v-mvc.js", at("K2", "ANIM[q.v] = [...ANIM[q.v]];")), /v-mvc\.js: the animation k2-\S+ is also in v-core-a\.js/);
fails("a share that does not follow the objectives", s => s.change("spring/course.js", "mock: 23", "mock: 22"), /section K has mock 22, and its objectives give 23/);
fails("a flashcard with no scene", s => s.append("spring/data/cards.js", "delete PRU_AT.cards[CARDS[0][0]];\n"), /flashcard .*: it does not name a scene/);
fails("a mock with no word on where its shares come from", s => s.change("spring/course.js", "mockNote:", "otherNote:"), /course\.js, exam\.mockNote: it needs its two languages/);
test("one part is checked alone, whatever the others have", () => {
  const { code, text } = check(s => { s.append("spring/data/q-boot.js", "((\n"); s.append(MVC, at("M1", `q.obj = "9.9";`)); }, "--of", "testing");
  assert.equal(code, 0, text); assert.match(text, /q-testing\.js: \d+ questions of 21/);
});
fails("one part alone, with something wrong in it", s => s.append(MVC, at("M1", `q.obj = "3.9";`)), /q-mvc\.js, M1 .*no objective 3\.9[^]*problems?\.\s*$/, "--of", "mvc");
// A form is written in four parts too. full: the part with its 16 questions, all of them of one objective.
const full = last(`FORMS.A.length = 0; for (let i = 0; i < 16; i++) FORMS.A.push({ ...q, s: "D", obj: "2.1.1" });`);
fails("a question of a form in the part of another", s => s.append(FORM, last(`q.obj = "4.1.1";`)), /q-form-a-3\.js, question \d+ .*: the objective 4\.1\.1 is not one of this file/, "--of", "form-a-3");
fails("the animation of a place of another part", s => s.append("spring/data/v-form-a-3.js", last(`ANIM["fa13-moved"] = ANIM[q.v]; q.v = "fa13-moved";`)), /q-form-a-3\.js, question (\d+) .*: its animation is fa13-moved, and its name has to start with fa\1-/, "--of", "form-a-3");
fails("a part of a form with too many questions of a section", s => s.append(FORM, full), /q-form-a-3\.js: it has 16 questions of section D, and it owes 10/, "--of", "form-a-3");
fails("a full part of a form with an objective left out", s => s.append(FORM, full), /q-form-a-3\.js: it is full, and it has no question of the objective 3\.2\.2/, "--of", "form-a-3");
fails("a plan of a form that does not add up to a mock", s => s.change("spring/course.js", "owes: { K: 12 }", "owes: { K: 13 }"), /the parts of form A do not owe the 23 questions of section K/);
fails("an objective that two parts of a form would ask about", s => s.change("spring/course.js", '"1.6.1", "1.6.2"]', '"1.6"]'), /the objective 1\.6\.3 is not of one part of form A, and only one/);
test("each part of a form is checked alone", () => {
  for (const f of ["a", "b"]) for (const n of [1, 2, 3, 4]) { const { code, text } = check(() => {}, "--of", "form-" + f + "-" + n); assert.equal(code, 0, text); assert.match(text, new RegExp("q-form-" + f + "-" + n + "\\.js: \\d+ questions of \\d+[^]*places \\d+ to \\d+ of form " + f.toUpperCase())); }
});
fails("the domain that a corporate network blocks", s => s.change("spring/course.js", "prumathe.andresdiegolanda.workers.dev", "prumathe.com"), /site\/spring\/course\.js: it names prumathe\.com/);
