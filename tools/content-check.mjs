// The content checks of Lag Zero (record 0005, step 2). Run by tools/verify.py.
// It checks every course of site/: each one is a folder with its course.js. It loads the files that the page of the course
// loads, in a sandbox, and prints one line for each problem. The counts are the ones of course.js.
// node tools/content-check.mjs [another site folder]: the tests use it on a broken copy.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), "../site"));
const PRUMATHE = "https://prumathe.andresdiegolanda.workers.dev/";
// The keys under which the readers of Kafka have their progress. They never change (record 0006).
const KAFKA_KEYS = { state: "lagzero.v1", time: "lagzero.time.v1" };
const LANG_KEY = "lagzero.lang";
const PARTS = ["inicio", "casos", "entrenar", "simulacro", "repaso", "modelos", "fichas", "labs", "guia", "libro", "tiempo"];
const problems = [];
let where = "";
const bad = text => problems.push(where + text);
const SPANISH = /[áéíóúñ¿¡]/i;
const read = file => fs.readFileSync(path.join(SITE, file), "utf8");
const there = file => fs.existsSync(path.join(SITE, file));
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const inSite = file => path.relative(SITE, file).split(path.sep).join("/");
// The scripts of a page, as paths from site/.
const scripts = page => there(page) ? [...read(page).matchAll(/<script src="([^"]+)"/g)].map(m => path.posix.join(path.posix.dirname(page), m[1])) : [];
// A text in the two languages, and the English one with no Spanish letter.
const both = (what, v) => { if (!Array.isArray(v) || v.length !== 2 || !v[0] || !v[1]) bad(what + ": it needs its two languages"); else if (SPANISH.test(v[1].replace(/Andrés Landa/g, ""))) bad(what + ": its English has Spanish letters"); };

// The bank of questions, the flashcards, their scenes and their animations: the same for every course that has them.
function bank(c, box, count) {
  const Q = box.KQ || [], per = {}, cards = box.CARDS || [], SECS = box.SECS || c.sections, ANIM = box.ANIM || {};
  Q.forEach((q, i) => {
    const at = "question " + (i + 1) + " (" + String(q.q).slice(0, 40) + ")";
    per[q.s] = (per[q.s] || 0) + 1;
    for (const k of ["s", "t", "q", "o", "e", "x"]) if (!q[k] || !q[k].length) bad(at + ": no " + k);
    if (!c.sections.some(s => s.id === q.s)) bad(at + ": there is no section " + q.s);
    if (q.x && SPANISH.test(q.x)) bad(at + ": its English explanation has Spanish letters");
    if (new Set(q.o).size !== q.o.length) bad(at + ": an option is repeated");
    if (!q.v) bad(at + ": no animation");
    if (q.t !== "o") {
      if (!q.a || !q.a.length || q.a.some(a => a < 0 || a >= q.o.length)) bad(at + ": an answer points to no option");
      if (q.t === "s" && q.a && q.a.length !== 1) bad(at + ": single choice with more than one answer");
      if (q.t === "m" && q.a && q.a.length < 2) bad(at + ": multiple response with one answer");
    }
  });
  if (new Set(Q.map(q => q.q)).size !== Q.length) bad("the bank: a question is repeated");
  // Every answer names the scene of the Prumathe course that explains it, as "lesson/scene", and that scene exists.
  for (const [slug, l] of Object.entries(box.PRU_LESSONS || {})) if (l.length !== 4 || l.some(x => x.length !== 2 || !x[0] || !x[1] || SPANISH.test(x[1]))) bad("PRU_LESSONS, " + slug + ": it needs its title and three scenes, in the two languages");
  Q.forEach((q, i) => place(box, "question " + (i + 1), q.p));
  if (Q.length && !c.prumathe.open) bad("course.js: it has questions, and its Prumathe course is marked as not published");
  // A tip never says the right option as it is written.
  Q.filter(q => q.v && ANIM[q.v] && q.a && q.t === "s").forEach(q => { const [cut, ...steps] = ANIM[q.v]; const said = steps.slice(0, cut).map(s => s[1]).join(" ").toLowerCase(), right = q.o[q.a[0]].toLowerCase(); if (right.length > 6 && said.includes(right)) bad("animation " + q.v + ": its tip says the answer"); });
  count("questions", Q.length, c.counts.questions || 0);
  if (Q.length) for (const s of SECS) {
    count("questions of section " + s.id, per[s.id] || 0, (c.counts.bySection || {})[s.id]);
    if (c.parts.includes("simulacro") && (per[s.id] || 0) < s.mock) bad("section " + s.id + ": fewer questions than the mock exam takes");
  }
  if (c.parts.includes("simulacro")) count("questions of a mock exam", c.sections.reduce((a, s) => a + s.mock, 0), c.exam.questions);

  count("flashcards", cards.length, c.counts.flashcards || 0);
  cards.forEach(k => {
    if (!k[4]) bad("flashcard " + k[0] + ": no note in English");
    if (SPANISH.test((k[4] || "") + (k[5] || "") + (k[6] || ""))) bad("flashcard " + k[0] + ": its English has Spanish letters");
    if (!(box.CARD_ANIM || {})[k[0]]) bad("flashcard " + k[0] + ": no animation");
    place(box, "flashcard " + k[0], ((box.PRU_AT || {}).cards || {})[k[0]]);
  });
  if (new Set(cards.map(k => k[0])).size !== cards.length) bad("the flashcards: a key is repeated");
  for (const k of Object.keys(box.CARD_ANIM || {})) if (!cards.some(x => x[0] === k)) bad("CARD_ANIM: there is no flashcard " + k);
}
function place(box, what, at) { const [slug, n, more] = String(at || "").split("/"); if (more || !(box.PRU_LESSONS || {})[slug] || !["1", "2", "3"].includes(n)) bad(what + ": it does not name a scene of Prumathe that explains it (" + at + ")"); }

// Each animation is used, has its two languages, and leaves something for the answer.
function animations(box) {
  const ANIM = box.ANIM || {};
  const used = new Set([...(box.KQ || []).map(q => q.v).filter(Boolean), ...Object.values(box.CARD_ANIM || {}), ...Object.values(box.FORM_ANIM || {}).flat(), ...Object.values(box.CASE_ANIM || {}).flat(), ...(box.GLOSS_ANIM || [])]);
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
}

// The casebook, its laboratory, its models and its two exam forms. Only the Kafka course has them.
function casebook(c, box, count) {
  const C = box.CCDAK_COURSE, ES = box.CASE_ES, W = box.WORKBOOK, R = box.RECALL, N = c.counts, AT = box.PRU_AT, FA = box.FORM_ANIM || {}, KA = box.CASE_ANIM || {}, GA = box.GLOSS_ANIM || [];
  if (!C || !ES || !W || !R || !AT) { bad("the casebook: a data file did not load"); return; }
  for (const s of box.SECS || []) {
    for (const k of ["n", "en", "obj", "objEn", "libro", "libroEn", "hueco", "huecoEn"]) if (!s[k] || !s[k].length) bad("section " + s.id + ": no " + k);
    if (s.obj.length !== s.objEn.length || s.libro.length !== s.libroEn.length) bad("section " + s.id + ": its two languages have lists of different length");
  }
  for (const f of ["A", "B"]) { count("places of form " + f, (AT.forms[f] || []).length, c.exam.questions); (AT.forms[f] || []).forEach((x, i) => place(box, "form " + f + ", row " + (i + 1), x)); count("animations of form " + f, (FA[f] || []).length, c.exam.questions); }
  for (const [k, items] of Object.entries(R.quiz)) items.forEach((_, i) => place(box, "check question " + (i + 1) + " of " + k, k + "/" + (AT.recall[k] || [])[i]));
  W.extraQuiz.forEach((_, i) => place(box, "extra check question " + (i + 1), AT.extra[i]));
  box.INVESTIGATION.forEach((_, i) => place(box, "incident " + (i + 1), AT.incidents[i]));
  const models = [...read(c.id + "/labs.js").matchAll(/LABS\.push\(\{\s*id: "([^"]+)"/g)];
  for (const m of models) place(box, "model " + m[1], AT.models[m[1]]);
  count("interactive models", models.length, N.models);
  count("animations of the vocabulary", GA.length, N.glossary);
  count("cases", C.lessons.length, N.cases);
  for (const l of C.lessons) {
    place(box, "the decision of case " + l.slug, AT.cases[l.slug]);
    if (!(KA[l.slug] || []).length) bad("case " + l.slug + ": no animation");
    const e = ES.cases[l.slug];
    if (!e) { bad("case " + l.slug + ": no Spanish text"); continue; }
    for (const k of ["title", "hook", "challenge", "finding"]) if (!e[k]) bad("case " + l.slug + ": no " + k + " in Spanish");
    if (e.scenes.length !== l.scenes.length || e.choices.length !== l.choices.length) bad("case " + l.slug + ": its two languages differ in scenes or in choices");
    if (l.foundation && !R.quiz[l.foundation]) bad("case " + l.slug + ": no check questions for " + l.foundation);
    if (!W.kits[W.activities[l.slug]]) bad("case " + l.slug + ": no laboratory exercise");
    for (const r of l.refs) if (!C.sources[r]) bad("case " + l.slug + ": the reference " + r + " is not in the sources");
  }
  const slugs = new Set(C.lessons.map(l => l.slug)), forms = [["A", box.EXAM_A, ES.examA], ["B", box.EXAM_B, ES.examB]];
  count("exam forms", forms.filter(f => f[1]).length, N.forms);
  for (const [form, raw, es] of forms) {
    const rows = String(raw || "").trim().split("\n");
    count("questions of form " + form, rows.length, c.exam.questions);
    count("Spanish explanations of form " + form, (es || []).length, c.exam.questions);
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
  count("check questions", checks, N.checks);
  count("glossary terms", R.glossary.length, N.glossary); count("glossary terms in Spanish", ES.glossary.length, N.glossary);
  count("field notes", box.FIELD_NOTES.length, N.notes);
  for (const n of box.FIELD_NOTES) if (!ES.notes[n[0]] || ES.notes[n[0]].length !== 3) bad("field note " + n[0] + ": no Spanish text");
  count("laboratory exercises", Object.keys(W.kits).length, N.exercises);
  for (const k in W.kits) if (!ES.kits[k] || ES.kits[k].length !== 2) bad("laboratory exercise " + k + ": no Spanish text");
  if (ES.objectives.length !== W.objectives.length) bad("the objectives: the two languages differ in length");
  if (ES.udemy.length !== W.udemy.length) bad("the course notes: the two languages differ in length");
  if (ES.inv.length !== box.INVESTIGATION.length || ES.inv.some((x, i) => x.evidence.length !== box.INVESTIGATION[i].evidence.length || x.decisions.length !== box.INVESTIGATION[i].decisions.length)) bad("the incidents: the two languages differ");
  count("files of the laboratory kit", (box.LAB_FILES || []).length, N.kitFiles);
  if (!there(c.id + "/downloads/ccdak-labs.zip")) bad("downloads/ccdak-labs.zip is missing");
}

// The field guide that the engine draws from data/guide.js.
function guide(c, box, count) {
  const G = box.GUIDE; let n = 0;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(G.read || "")) bad("the guide: it does not say when its sources were read");
  if (!(c.exam.score > 0)) bad("course.js: the guide shows exam.score, and it is missing");
  if (!(G.sources || []).length) bad("the guide: no source");
  for (const s of G.sources || []) { both("the guide, source " + s[1], s[0]); if (!/^https:\/\//.test(s[1])) bad("the guide: a source without its address"); }
  for (const k of ["intro", "silent", ...(c.open ? [] : ["coming"])]) both("the guide, " + k, G[k]);
  (G.facts || []).forEach((f, i) => { both("the guide, fact " + (i + 1), f[0]); both("the guide, fact " + (i + 1), f[1]); });
  for (const s of c.sections) if (!((G.sections || {})[s.id] || []).length) bad("the guide: section " + s.id + " has no objectives");
  for (const [id, groups] of Object.entries(G.sections || {})) {
    const i = c.sections.findIndex(s => s.id === id) + 1;
    if (!i) bad("the guide: there is no section " + id);
    groups.forEach(([num, title, list], g) => {
      if (num !== i + "." + (g + 1)) bad("the guide: the objective " + num + " is out of its place");
      both("the guide, objective " + num, title); n += list.length || 1;
      list.forEach(([m, text], k) => { if (m !== num + "." + (k + 1)) bad("the guide: the objective " + m + " is out of its place"); both("the guide, objective " + m, text); });
    });
  }
  count("objectives of the exam", n, c.counts.objectives);
}

// One course: its configuration, the files of its page, and the content of each part it has.
function course(id) {
  where = "site/" + id + ": ";
  const page = id + "/index.html", loaded = scripts(page);
  if (!there(page)) { bad("its index.html is missing"); return null; }
  for (const src of loaded) if (!there(src)) bad("index.html loads " + src + ", which does not exist");
  for (const file of walk(path.join(SITE, id)).map(inSite).filter(f => f.endsWith(".js"))) if (!loaded.includes(file)) bad("no script tag in its index.html loads " + file);
  if (loaded[0] !== id + "/course.js") bad("index.html does not load course.js before everything else");
  if (loaded[1] !== "engine/lang.js" || loaded.at(-1) !== "engine/app.js") bad("index.html does not load engine/lang.js after course.js, and engine/app.js at the end");
  const box = {}; box.window = box; vm.createContext(box);
  // anim.js gives the pieces that the animations are made of.
  for (const src of loaded.filter(s => (s === id + "/course.js" || s.startsWith(id + "/data/") || s === "engine/anim.js") && there(s))) {
    try { vm.runInContext(read(src), box, { filename: src }); } catch (e) { bad(src + " does not run: " + e.message); }
  }
  // What is missing or does not run is said above. The content cannot be counted without it.
  if (problems.some(p => p.startsWith(where) && /which does not exist$| does not run: /.test(p))) return null;
  const c = box.COURSE;
  if (!c || c.id !== id) { bad("course.js does not describe the course " + id); return null; }
  const count = (what, got, want) => { if (got !== want) bad(what + ": " + got + ", and course.js says " + want); };
  for (const k of ["name", "title"]) if (!c[k]) bad("course.js: no " + k);
  for (const k of ["tagline", "about", "foot"]) both("course.js, " + k, c[k]);
  for (const k of ["name", "code", "topic"]) if (!c.exam[k]) bad("course.js: no exam." + k);
  for (const k of ["minutes", "questions"]) if (!(c.exam[k] > 0)) bad("course.js: no exam." + k);
  for (const s of c.sections) both("course.js, section " + s.id, [s.n, s.en]);
  if (new Set(c.sections.map(s => s.id)).size !== c.sections.length) bad("course.js: a section is repeated");
  if (!c.parts.length || c.parts.some(p => !PARTS.includes(p)) || new Set(c.parts).size !== c.parts.length) bad("course.js: a part does not exist or is repeated, or there is none");
  if (c.prumathe.url !== PRUMATHE + id + "-from-scratch/") bad("course.js: prumathe.url is not the workers.dev address of its Prumathe course");
  // A part is there only with its content, and content only with its part.
  const has = p => c.parts.includes(p), G = box.GUIDE;
  const needs = [["entrenar", (box.KQ || []).length], ["fichas", (box.CARDS || []).length], ["casos", box.CCDAK_COURSE], ["guia", G || box.CCDAK_COURSE], ["modelos", there(id + "/labs.js")], ["labs", box.WORKBOOK]];
  for (const [p, content] of needs) if (has(p) !== !!content) bad(content ? "it has the content of the part " + p + ", and course.js does not list it" : "course.js lists the part " + p + ", and it has no content");
  for (const p of ["inicio", "simulacro", "repaso", "tiempo", "libro"]) if (has(p) && !has("entrenar")) bad("course.js lists the part " + p + ", which needs entrenar");
  bank(c, box, count); animations(box);
  if (has("casos")) casebook(c, box, count);
  if (G) guide(c, box, count);
  return c;
}

// Every folder of site/ is a course, except the engine.
const ids = fs.readdirSync(SITE, { withFileTypes: true }).filter(e => e.isDirectory() && e.name !== "engine").map(e => e.name).sort();
const courses = ids.map(course).filter(Boolean);
where = "";

// The main page lists every course, and nothing that does not exist.
const main = scripts("index.html");
for (const src of main) if (!there(src)) bad("site/index.html: it loads " + src + ", which does not exist");
for (const id of ids) if (!main.includes(id + "/course.js")) bad("site/index.html: it does not list the course " + id);
if (main.at(-1) !== "engine/home.js" || main.at(-2) !== "engine/lang.js") bad("site/index.html: it does not load engine/lang.js and engine/home.js at the end");
const used = new Set([...main, ...ids.flatMap(id => scripts(id + "/index.html"))]);
for (const file of walk(path.join(SITE, "engine")).map(inSite).filter(f => f.endsWith(".js"))) if (!used.has(file)) bad("site/" + file + ": no page loads it");

// The progress of the reader: each course under its own keys, and Kafka under the ones it always had.
const keys = courses.flatMap(c => ["state", "time", "old"].map(k => c.keys[k]).filter(Boolean));
for (const c of courses) if (!c.keys.state || !c.keys.time) bad("site/" + c.id + "/course.js: it needs its two storage keys");
if (new Set([...keys, LANG_KEY]).size !== keys.length + 1) bad("two storage keys are the same, and one course would write over another");
const kafka = courses.find(c => c.id === "kafka");
if (!ids.includes("kafka")) bad("site/kafka: the Kafka course is missing");
if (kafka) for (const [k, v] of Object.entries(KAFKA_KEYS)) if (kafka.keys[k] !== v) bad("site/kafka/course.js: keys." + k + " is not " + v + ", and the readers would lose what they have");
if (!there("engine/lang.js") || !read("engine/lang.js").includes('LANG_KEY = "' + LANG_KEY + '"')) bad("site/engine/lang.js: the key of the language is not " + LANG_KEY);

// The links to Prumathe start at the address that opens from a corporate network.
for (const file of walk(SITE).filter(f => /\.(html|js|css)$/.test(f))) if (fs.readFileSync(file, "utf8").includes("prumathe.com")) bad("site/" + inSite(file) + ": it names prumathe.com, which does not open from a corporate network. The address is prumathe.url, in the course.js of each course");

for (const p of problems) console.log(p);
if (problems.length) { console.log(problems.length + (problems.length === 1 ? " problem." : " problems.")); process.exit(1); }
const told = c => c.name + (c.open ? "" : ", in preparation") + " (" + [[c.counts.questions, "questions"], [c.counts.cases, "cases"], [c.counts.forms, "forms of " + c.exam.questions], [c.counts.flashcards, "flashcards"], [c.counts.exercises, "exercises"], [c.counts.objectives, "objectives"]].filter(x => x[0]).map(x => x.join(" ")).join(", ") + ")";
console.log("Content whole, in two languages, in " + courses.length + " courses: " + courses.map(told).join("; ") + ".");
