// The content checks of Lag Zero (record 0005, step 2). Run by tools/verify.py.
// It loads the data files that site/index.html loads, in a sandbox, and prints one line for each problem.
// The counts are the ones written in onboarding/project.md.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const COUNTS = { questions: 146, bySection: { A: 41, F: 30, C: 23, O: 19, S: 20, T: 13 }, flashcards: 47, cases: 17, formRows: 60, exercises: 13, notes: 10, glossary: 45, checks: 51, kitFiles: 13, models: 9 };
// The sections whose questions and flashcards have their animations (T14).
const ANIMATED = ["F", "A", "C", "O", "S", "T"];
const problems = [];
const bad = text => problems.push(text);
const SPANISH = /[áéíóúñ¿¡]/i;

const html = fs.readFileSync(path.join(SITE, "index.html"), "utf8");
const loaded = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const name of fs.readdirSync(path.join(SITE, "data"))) if (!loaded.includes("data/" + name)) bad("site/data/" + name + ": no script tag in site/index.html loads it");
const box = {}; box.window = box; vm.createContext(box);
// anim.js gives the pieces that the animations of data/v-*.js are made of.
for (const src of loaded.filter(s => s.startsWith("data/") || s === "anim.js")) {
  const file = path.join(SITE, src);
  if (!fs.existsSync(file)) { bad("site/index.html: it loads " + src + ", which does not exist"); continue; }
  vm.runInContext(fs.readFileSync(file, "utf8"), box, { filename: src });
}
const count = (what, got, want) => { if (got !== want) bad(what + ": " + got + ", and onboarding/project.md says " + want); };

// The bank of questions.
const Q = box.KQ || [], per = {};
Q.forEach((q, i) => {
  const at = "question " + (i + 1) + " (" + String(q.q).slice(0, 40) + ")";
  per[q.s] = (per[q.s] || 0) + 1;
  for (const k of ["s", "t", "q", "o", "e", "x"]) if (!q[k] || !q[k].length) bad(at + ": no " + k);
  if (q.x && SPANISH.test(q.x)) bad(at + ": its English explanation has Spanish letters");
  if (new Set(q.o).size !== q.o.length) bad(at + ": an option is repeated");
  if (q.t !== "o") {
    if (!q.a || !q.a.length || q.a.some(a => a < 0 || a >= q.o.length)) bad(at + ": an answer points to no option");
    if (q.t === "s" && q.a && q.a.length !== 1) bad(at + ": single choice with more than one answer");
    if (q.t === "m" && q.a && q.a.length < 2) bad(at + ": multiple response with one answer");
  }
});
if (new Set(Q.map(q => q.q)).size !== Q.length) bad("the bank: a question is repeated");
// Every answer names the scene of "Kafka from scratch" that explains it, as "lesson/scene", and that scene exists.
const PL = box.PRU_LESSONS || {}, AT = box.PRU_AT || { forms: {}, cards: {}, recall: {}, extra: [], incidents: [], cases: {}, models: {} };
const place = (what, at) => { const [slug, n, more] = String(at || "").split("/"); if (more || !PL[slug] || !["1", "2", "3"].includes(n)) bad(what + ": it does not name a scene of Prumathe that explains it (" + at + ")"); };
for (const [slug, l] of Object.entries(PL)) if (l.length !== 4 || l.some(x => x.length !== 2 || !x[0] || !x[1] || SPANISH.test(x[1]))) bad("PRU_LESSONS, " + slug + ": it needs its title and three scenes, in the two languages");
Q.forEach((q, i) => place("question " + (i + 1), q.p));
for (const f of ["A", "B"]) { count("places of form " + f, (AT.forms[f] || []).length, COUNTS.formRows); (AT.forms[f] || []).forEach((x, i) => place("form " + f + ", row " + (i + 1), x)); }
(box.CARDS || []).forEach(c => place("flashcard " + c[0], AT.cards[c[0]]));
for (const [k, items] of Object.entries((box.RECALL || { quiz: {} }).quiz)) items.forEach((_, i) => place("check question " + (i + 1) + " of " + k, k + "/" + (AT.recall[k] || [])[i]));
((box.WORKBOOK || {}).extraQuiz || []).forEach((_, i) => place("extra check question " + (i + 1), AT.extra[i]));
(box.INVESTIGATION || []).forEach((_, i) => place("incident " + (i + 1), AT.incidents[i]));
(box.CCDAK_COURSE || { lessons: [] }).lessons.forEach(l => place("the decision of case " + l.slug, AT.cases[l.slug]));
for (const m of fs.readFileSync(path.join(SITE, "labs.js"), "utf8").matchAll(/LABS\.push\(\{\s*id: "([^"]+)"/g)) place("model " + m[1], AT.models[m[1]]);

// The animations: one for each question, flashcard, question of a form and term of the vocabulary, and one or more for each case.
const ANIM = box.ANIM || {}, FA = box.FORM_ANIM || {}, KA = box.CASE_ANIM || {}, GA = box.GLOSS_ANIM || [];
const used = new Set([...Q.map(q => q.v).filter(Boolean), ...Object.values(box.CARD_ANIM || {}), ...Object.values(FA).flat(), ...Object.values(KA).flat(), ...GA]);
for (const f of ["A", "B"]) count("animations of form " + f, (FA[f] || []).length, COUNTS.formRows);
count("animations of the vocabulary", GA.length, COUNTS.glossary);
for (const l of (box.CCDAK_COURSE || { lessons: [] }).lessons) if (!(KA[l.slug] || []).length) bad("case " + l.slug + ": no animation");
for (const s of ANIMATED) Q.filter(q => q.s === s).forEach(q => { if (!q.v) bad("question of section " + s + " (" + q.q.slice(0, 40) + "): no animation"); });
for (const s of ANIMATED) (box.CARDS || []).filter(c => c[3] === s).forEach(c => { if (!(box.CARD_ANIM || {})[c[0]]) bad("flashcard " + c[0] + ": no animation"); });
for (const c of Object.keys(box.CARD_ANIM || {})) if (!(box.CARDS || []).some(x => x[0] === c)) bad("CARD_ANIM: there is no flashcard " + c);
for (const v of used) if (!ANIM[v]) bad("the animation " + v + " does not exist");
for (const [id, [cut, ...steps]] of Object.entries(ANIM)) {
  if (!used.has(id)) bad("animation " + id + ": nothing uses it");
  if (!(cut >= 2 && cut < steps.length)) bad("animation " + id + ": its tip has " + cut + " of " + steps.length + " steps; it needs two or more, and something left for the answer");
  steps.forEach(([es, en, ch], i) => {
    if (!es || !en || !ch) bad("animation " + id + ", step " + (i + 1) + ": it lacks a language or its pieces");
    if (SPANISH.test(en || "")) bad("animation " + id + ", step " + (i + 1) + ": its English has Spanish letters");
    for (const [k, p] of Object.entries(ch || {})) if (p) for (const v of [p.name, p.sub]) if (Array.isArray(v) && (v.length !== 2 || SPANISH.test(v[1]))) bad("animation " + id + ", step " + (i + 1) + ", piece " + k + ": it needs its two languages");
  });
}
// A tip never says the right option as it is written.
Q.filter(q => q.v && ANIM[q.v] && q.a && q.t === "s").forEach(q => { const [cut, ...steps] = ANIM[q.v]; const said = steps.slice(0, cut).map(s => s[1]).join(" ").toLowerCase(), right = q.o[q.a[0]].toLowerCase(); if (right.length > 6 && said.includes(right)) bad("animation " + q.v + ": its tip says the answer"); });
count("questions", Q.length, COUNTS.questions);
for (const s of box.SECS || []) {
  count("questions of section " + s.id, per[s.id] || 0, COUNTS.bySection[s.id]);
  for (const k of ["n", "en", "obj", "objEn", "libro", "libroEn", "hueco", "huecoEn"]) if (!s[k] || !s[k].length) bad("section " + s.id + ": no " + k);
  if (s.obj.length !== s.objEn.length || s.libro.length !== s.libroEn.length) bad("section " + s.id + ": its two languages have lists of different length");
  if ((per[s.id] || 0) < s.mock) bad("section " + s.id + ": fewer questions than the mock exam takes");
}
count("questions of a mock exam", (box.SECS || []).reduce((a, s) => a + s.mock, 0), COUNTS.formRows);

// The flashcards.
const cards = box.CARDS || [];
count("flashcards", cards.length, COUNTS.flashcards);
cards.forEach(c => { if (!c[4]) bad("flashcard " + c[0] + ": no note in English"); if (SPANISH.test((c[4] || "") + (c[5] || "") + (c[6] || ""))) bad("flashcard " + c[0] + ": its English has Spanish letters"); });
if (new Set(cards.map(c => c[0])).size !== cards.length) bad("the flashcards: a key is repeated");

// The casebook and its Spanish text.
const C = box.CCDAK_COURSE, ES = box.CASE_ES, W = box.WORKBOOK, R = box.RECALL;
if (!C || !ES || !W || !R) bad("the casebook: a data file did not load");
else {
  count("cases", C.lessons.length, COUNTS.cases);
  for (const l of C.lessons) {
    const e = ES.cases[l.slug];
    if (!e) { bad("case " + l.slug + ": no Spanish text"); continue; }
    for (const k of ["title", "hook", "challenge", "finding"]) if (!e[k]) bad("case " + l.slug + ": no " + k + " in Spanish");
    if (e.scenes.length !== l.scenes.length || e.choices.length !== l.choices.length) bad("case " + l.slug + ": its two languages differ in scenes or in choices");
    if (l.foundation && !R.quiz[l.foundation]) bad("case " + l.slug + ": no check questions for " + l.foundation);
    if (!W.kits[W.activities[l.slug]]) bad("case " + l.slug + ": no laboratory exercise");
    for (const r of l.refs) if (!C.sources[r]) bad("case " + l.slug + ": the reference " + r + " is not in the sources");
  }
  const slugs = new Set(C.lessons.map(l => l.slug));
  for (const [form, raw, es] of [["A", box.EXAM_A, ES.examA], ["B", box.EXAM_B, ES.examB]]) {
    const rows = String(raw || "").trim().split("\n");
    count("questions of form " + form, rows.length, COUNTS.formRows);
    count("Spanish explanations of form " + form, (es || []).length, COUNTS.formRows);
    rows.forEach((row, i) => {
      const f = row.split("|");
      if (f.length !== 7 || f.some(x => !x)) bad("form " + form + ", row " + (i + 1) + ": it does not have its seven fields");
      if (!slugs.has(f[0])) bad("form " + form + ", row " + (i + 1) + ": the case " + f[0] + " does not exist");
      if (f[1] && f[1].startsWith("MATCH ") && f[1].slice(f[1].lastIndexOf(":") + 1).split("/").length !== 4) bad("form " + form + ", row " + (i + 1) + ": a matching question without its four labels");
    });
  }
  let checks = W.extraQuiz.length;
  for (const k in R.quiz) { checks += R.quiz[k].length; if (!ES.recall[k] || ES.recall[k].length !== R.quiz[k].length) bad("check questions of " + k + ": the Spanish explanations do not match"); }
  if (ES.extraQuiz.length !== W.extraQuiz.length) bad("the extra check questions: the Spanish explanations do not match");
  count("check questions", checks, COUNTS.checks);
  count("glossary terms", R.glossary.length, COUNTS.glossary); count("glossary terms in Spanish", ES.glossary.length, COUNTS.glossary);
  count("field notes", box.FIELD_NOTES.length, COUNTS.notes);
  for (const n of box.FIELD_NOTES) if (!ES.notes[n[0]] || ES.notes[n[0]].length !== 3) bad("field note " + n[0] + ": no Spanish text");
  count("laboratory exercises", Object.keys(W.kits).length, COUNTS.exercises);
  for (const k in W.kits) if (!ES.kits[k] || ES.kits[k].length !== 2) bad("laboratory exercise " + k + ": no Spanish text");
  if (ES.objectives.length !== W.objectives.length) bad("the objectives: the two languages differ in length");
  if (ES.udemy.length !== W.udemy.length) bad("the course notes: the two languages differ in length");
  if (ES.inv.length !== box.INVESTIGATION.length || ES.inv.some((x, i) => x.evidence.length !== box.INVESTIGATION[i].evidence.length || x.decisions.length !== box.INVESTIGATION[i].decisions.length)) bad("the incidents: the two languages differ");
  count("files of the laboratory kit", (box.LAB_FILES || []).length, COUNTS.kitFiles);
}
// The links to Prumathe start at one address, the one that opens from a corporate network.
if (box.PRUMATHE !== "https://prumathe.andresdiegolanda.workers.dev/kafka-from-scratch/" || box.PRU !== box.PRUMATHE + "lessons/") bad("site/data/meta.js: PRUMATHE is not the workers.dev address of the course, or PRU is not its lessons folder");
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const file of walk(SITE).filter(f => /\.(html|js|css)$/.test(f))) if (fs.readFileSync(file, "utf8").includes("prumathe.com")) bad(path.relative(ROOT, file).split(path.sep).join("/") + ": it names prumathe.com, which does not open from a corporate network. The address is PRUMATHE, in site/data/meta.js");
if (!fs.existsSync(path.join(SITE, "downloads/ccdak-labs.zip"))) bad("site/downloads/ccdak-labs.zip is missing");
count("interactive models", (fs.readFileSync(path.join(SITE, "labs.js"), "utf8").match(/LABS\.push\(/g) || []).length, COUNTS.models);

for (const p of problems) console.log(p);
if (problems.length) { console.log(problems.length + (problems.length === 1 ? " problem." : " problems.")); process.exit(1); }
console.log("Content whole: " + Q.length + " questions, " + C.lessons.length + " cases, two forms of " + COUNTS.formRows + ", " + cards.length + " flashcards, " + Object.keys(W.kits).length + " exercises, each with its two languages.");
