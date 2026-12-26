// The content checks of Lag Zero (record 0005, step 2). Run by tools/verify.py.
// It checks every course of site/: each one is a folder with its course.js. It loads the files that the page of the course
// loads, in a sandbox, and prints one line for each problem. The counts are the ones of course.js.
// node tools/content-check.mjs [another site folder]: the tests use it on a broken copy.
// node tools/content-check.mjs --of mvc: only one part of a bank written in parts, for whoever is writing it. It loads no other part.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2), only = args.indexOf("--of"), OF = only < 0 ? "" : args.splice(only, 2)[1] || "?";
const SITE = path.resolve(args[0] || path.join(path.dirname(fileURLToPath(import.meta.url)), "../site"));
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
    if (!q.o) return;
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
    if (c.open && c.parts.includes("simulacro") && (per[s.id] || 0) < s.mock) bad("section " + s.id + ": fewer questions than the mock exam takes");
  }
  if (!OF) { clues("the bank", Q.filter(q => q.t === "s")); for (const s of SECS) clues("the bank, section " + s.id, Q.filter(q => q.t === "s" && q.s === s.id)); }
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

// The right option does not show by its length. Whoever does not know and picks the longest option, or the shortest one, should get about 1 in 4 or 1 in 3.
// A set of 30 single choice questions or more has a limit of 40%, and one of 10 to 29, where a single question weighs more, of 50%.
function clues(what, l) {
  l = l.filter(q => q.o && q.a && q.a.length === 1); if (l.length < 10) return;
  const limit = l.length < 30 ? 50 : 40;
  for (const [name, pick] of [["longest", Math.max], ["shortest", Math.min]]) {
    const hits = l.reduce((sum, q) => { const size = q.o.map(x => x.length), best = pick(...size); return sum + (size[q.a[0]] === best ? 1 / size.filter(x => x === best).length : 0); }, 0);
    const got = Math.round(100 * hits / l.length); if (got > limit) bad(what + ": picking the " + name + " option gets " + got + "% of the single choice questions, and the limit is " + limit + "%");
  }
}

// Each animation is used, has its two languages, and leaves something for the answer.
function animations(box, made) {
  const ANIM = box.ANIM || {};
  const used = new Set([...(box.KQ || []).map(q => q.v).filter(Boolean), ...Object.values(box.CARD_ANIM || {}), ...Object.values(box.FORMS || {}).flat().map(q => q.v).filter(Boolean), ...Object.values(box.FORM_ANIM || {}).flat(), ...Object.values(box.CASE_ANIM || {}).flat(), ...(box.GLOSS_ANIM || [])]);
  for (const v of used) if (!ANIM[v]) bad("the animation " + v + " does not exist");
  for (const [id, [cut, ...steps]] of Object.entries(ANIM)) {
    // In a bank written in parts, each line names the file.
    const from = made ? made.anim[id] + ", " : "";
    if (!used.has(id)) bad(from + "animation " + id + ": nothing uses it");
    if (!(cut >= 2 && cut < steps.length)) bad(from + "animation " + id + ": its tip has " + cut + " of " + steps.length + " steps; it needs two or more, and something left for the answer");
    steps.forEach(([es, en, ch], i) => {
      if (!es || !en || !ch) bad(from + "animation " + id + ", step " + (i + 1) + ": it lacks a language or its pieces");
      if (SPANISH.test(en || "")) bad(from + "animation " + id + ", step " + (i + 1) + ": its English has Spanish letters");
      for (const [k, p] of Object.entries(ch || {})) if (p) for (const v of [p.name, p.sub]) if (Array.isArray(v) && (v.length !== 2 || SPANISH.test(v[1]))) bad(from + "animation " + id + ", step " + (i + 1) + ", piece " + k + ": it needs its two languages");
    });
  }
}

// A course whose bank is written in parts (course.bank): each part has its file of questions and its file of animations, and each fixed form too.
// What is written apart has to fit together: this checks what each file says, and that none repeats another. made: which file each thing came from.
const NUMBER = { 2: "TWO", 3: "THREE", 4: "FOUR" };
// The documentation of the versions of the exam, and the official pages of what Spring stands on.
const SPRING_DOCS = /^https:\/\/docs\.spring\.io\/(spring-framework\/docs\/5\.3|spring-boot\/docs\/2\.5|spring-security\/site\/docs\/5\.5|spring-data\/[a-z]+\/docs\/2\.5)[.\dx]*\//;
const OTHER_DOCS = /^https:\/\/(junit\.org|docs\.junit\.org|site\.mockito\.org|javadoc\.io|micrometer\.io|docs\.micrometer\.io|docs\.oracle\.com|docs\.jboss\.org|docs\.hibernate\.org|hibernate\.org|jakarta\.ee|www\.rfc-editor\.org|datatracker\.ietf\.org|maven\.apache\.org|tomcat\.apache\.org|docs\.gradle\.org)\//;
// The terms of the exam that stay in English in the Spanish text (docs/site-contract.md), by the Spanish word that should not be there.
const TERMS = [["[aá]mbitos?", "scope"], ["perfil(es)?", "profile"], ["propiedad(es)?", "properties"], ["apoderados?", "proxy"], ["consejos?", "advice"], ["puntos? de corte", "pointcut"], ["retrollamadas?|devoluci[oó]n(es)? de llamada", "callback"], ["propagaci[oó]n", "propagation"], ["reversi[oó]n", "rollback"], ["controlador(es|as?)?", "controller, or driver"], ["puntos? finale?s?", "endpoint"], ["(prueba|test)s? de (capa|porci[oó]n|corte)", "slice test"], ["auto-?configuraci[oó]n|configuraci[oó]n autom[aá]tica", "auto-configuration"], ["indicador(es)? de salud", "health indicator"]].map(([es, en]) => [new RegExp("(?<!\\p{L})(" + es + ")(?!\\p{L})", "iu"), en]);
const inEnglish = (what, text) => { for (const [re, en] of TERMS) { const m = re.exec(text || ""); if (m) bad(what + ": its Spanish says \"" + m[0] + "\"; the term of the exam stays in English: " + en); } };
const words = q => new Set((q.q + " " + (q.o || []).join(" ")).toLowerCase().match(/[a-z0-9@]+/g));
const alike = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / (a.size + b.size - n); };
// A whole number of things, shared in proportion to a list of numbers, with the largest remainders. A tie goes to the first one.
const share = (total, list) => { const sum = list.reduce((a, b) => a + b, 0), out = list.map(x => Math.floor(total * x / sum)), rest = list.map((x, i) => [(total * x) % sum, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]); for (let k = 0; out.reduce((a, b) => a + b, 0) < total; k++) out[rest[k][1]]++; return out; };

// Whether an objective is in the groups of a part. A group can also be one objective.
const covers = (p, n) => p.groups.some(g => n === g || String(n).startsWith(g + "."));

function planned(c, box, made, count) {
  const Q = box.KQ || [], F = box.FORMS || {}, ANIM = box.ANIM || {}, GOALS = {}, whole = c.exam.questions;
  // Every objective of the guide, with its section: a group with none of its own counts as one.
  for (const [id, groups] of Object.entries(box.GUIDE.sections)) for (const [num, , list] of groups) for (const n of list.length ? list.map(x => x[0]) : [num]) GOALS[n] = id;
  const goals = c.sections.map(s => Object.values(GOALS).filter(x => x === s.id).length);
  // The parts of the fixed forms. The place of a question among the 60 is the first one of its part, and then the order of its file.
  const parts = Object.entries(c.forms || {}), inPart = part => Object.values(F).flat().filter(q => made.get(q) === "q-" + part + ".js");
  const spot = q => { const x = parts.find(([part]) => made.get(q) === "q-" + part + ".js"); return x ? x[1].from + inPart(x[0]).indexOf(q) : "with no place"; };
  const name = q => (made.get(q) || "a file") + ", " + (q.id || "question " + spot(q)) + " (" + String(q.q).slice(0, 40) + ")";
  const sources = (what, src) => { if (!Array.isArray(src) || !src.length) bad(what + ": no src, the pages that prove it"); for (const u of src || []) if (!SPRING_DOCS.test(u) && !OTHER_DOCS.test(u)) bad(what + ": its source is not the official documentation of the versions of the exam: " + u); };
  const one = (q, prefix) => {
    const at = name(q), o = q.o || [], a = q.a || [];
    for (const k of ["s", "obj", "t", "q", "o", "a", "e", "x", "p", "v"]) if (!q[k] || !q[k].length) bad(at + ": no " + k);
    if (GOALS[q.obj] !== q.s) bad(at + ": section " + q.s + " has no objective " + q.obj + " in the guide");
    if (q.t !== "s" && q.t !== "m") bad(at + ": the exam has single choice, s, and multiple choice, m");
    if (q.t === "s" && (o.length !== 4 || a.length !== 1)) bad(at + ": single choice has four options and one answer");
    if (q.t === "m" && (o.length < 4 || o.length > 6 || a.length < 2 || a.length >= o.length - 1)) bad(at + ": multiple choice has four to six options, two answers or more, and at least two wrong ones");
    if (q.t === "m" && !new RegExp("\\b" + NUMBER[a.length] + "\\b").test(q.q)) bad(at + ": the question does not say how many to choose, " + NUMBER[a.length]);
    if (new Set(o).size !== o.length || new Set(a).size !== a.length || a.some(x => !(x >= 0 && x < o.length))) bad(at + ": an option is repeated, or an answer points to no option");
    if (o.some(x => /\b(all|none|both) of the (above|below|others)|\babove\b/i.test(x))) bad(at + ": an option speaks of the others, and the options are shuffled");
    if (SPANISH.test(q.q + o.join("") + q.x)) bad(at + ": its English has Spanish letters");
    inEnglish(at, q.e); sources(at, q.src); place(box, at, q.p);
    if (!ANIM[q.v]) return bad(at + ": the animation " + q.v + " does not exist");
    if (!q.v.startsWith(prefix + "-")) bad(at + ": its animation is " + q.v + ", and its name has to start with " + prefix + "-");
    const [cut, ...steps] = ANIM[q.v], tip = steps.slice(0, cut);
    for (const right of a.map(x => o[x] || "")) if (right.length > 6 && [0, 1].some(l => tip.some(s => String(s[l]).toLowerCase().includes(right.toLowerCase())))) bad(at + ": the tip of its animation says the answer");
  };
  const total = Object.values(c.bank).reduce((a, p) => a + p.to - p.from + 1, 0);
  const size = Object.fromEntries(c.sections.map(s => [s.id, Object.values(c.bank).filter(p => p.s === s.id).reduce((a, p) => a + p.to - p.from + 1, 0)]));
  // The share of each section is in proportion to its objectives, in a mock and in the plan of the bank (record 0008).
  share(whole, goals).forEach((n, i) => { if (c.sections[i].mock !== n) bad("course.js: section " + c.sections[i].id + " has mock " + c.sections[i].mock + ", and its objectives give " + n); });
  share(total, goals).forEach((n, i) => { if (size[c.sections[i].id] !== n) bad("course.js: the bank plans " + size[c.sections[i].id] + " questions of section " + c.sections[i].id + ", and its objectives give " + n); });
  const ids = new Set();
  for (const [part, p] of Object.entries(c.bank)) {
    const mine = Q.filter(q => made.get(q) === "q-" + part + ".js");
    for (const q of mine) {
      const n = /^[A-Z][1-9]\d*$/.test(q.id || "") ? +q.id.slice(1) : 0;
      if (q.s !== p.s || (q.id || "")[0] !== p.s || n < p.from || n > p.to) bad(name(q) + ": this file has the questions " + p.s + p.from + " to " + p.s + p.to);
      if (ids.has(q.id)) bad(name(q) + ": the id " + q.id + " is repeated"); ids.add(q.id);
      if (!covers(p, q.obj)) bad(name(q) + ": the objective " + q.obj + " is not one of this file");
      one(q, String(q.id).toLowerCase());
    }
    if (c.open && mine.length !== p.to - p.from + 1) bad("q-" + part + ".js: it has " + mine.length + " questions of the " + (p.to - p.from + 1) + " planned, and the course is open");
  }
  for (const q of Q) if (!Object.keys(c.bank).some(part => made.get(q) === "q-" + part + ".js")) bad(name(q) + ": course.js does not plan this file");
  if (c.open) for (const n of Object.keys(GOALS)) if (!Q.some(q => q.obj === n)) bad("the bank: no question of the objective " + n);
  // The fixed forms: 60 questions with the share of a mock, none of them in the bank or in the other form.
  const late = c.counts.unfinished || {};
  for (const f of ["A", "B"]) {
    const l = F[f] || [];
    for (const q of l) { if (!parts.some(([part, p]) => p.form === f && made.get(q) === "q-" + part + ".js")) bad(name(q) + ": course.js does not plan this file for form " + f); if (q.id) bad(name(q) + ": a question of a form has no id"); one(q, "f" + f.toLowerCase() + spot(q)); }
    // The plan: the places follow one another up to 60, the sections add up to a mock, and each objective is of one part.
    const plan = parts.filter(([, p]) => p.form === f); let next = 1;
    for (const [part, p] of plan) { if (p.from !== next || p.to - p.from + 1 !== Object.values(p.owes).reduce((a, b) => a + b, 0)) bad("course.js: the places of " + part + " do not follow the part before, or are not as many as it owes"); next = p.to + 1; }
    if (next !== whole + 1) bad("course.js: the parts of form " + f + " do not have the " + whole + " places");
    for (const s of c.sections) if (plan.reduce((a, [, p]) => a + (p.owes[s.id] || 0), 0) !== s.mock) bad("course.js: the parts of form " + f + " do not owe the " + s.mock + " questions of section " + s.id);
    for (const n of Object.keys(GOALS)) if (plan.filter(([, p]) => p.owes[GOALS[n]] && covers(p, n)).length !== 1) bad("course.js: the objective " + n + " is not of one part of form " + f + ", and only one");
    for (const [part, p] of plan) {
      const mine = inPart(part), size = p.to - p.from + 1;
      for (const q of mine) if (!covers(p, q.obj)) bad(name(q) + ": the objective " + q.obj + " is not one of this file");
      if (mine.length > size) bad("q-" + part + ".js: it has " + mine.length + " questions, and its places are " + size);
      for (const [s, n] of Object.entries(p.owes)) { const got = mine.filter(q => q.s === s).length; if (got > n || (mine.length >= size && got < n)) bad("q-" + part + ".js: it has " + got + " questions of section " + s + ", and it owes " + n); }
      if (mine.length >= size) for (const n of Object.keys(GOALS).filter(n => covers(p, n))) if (!mine.some(q => q.obj === n)) bad("q-" + part + ".js: it is full, and it has no question of the objective " + n);
    }
    if (f in late ? late[f] !== l.length || l.length === whole || c.open : l.length !== whole) bad("form " + f + ": it has " + l.length + " questions, and course.js says " + (f in late ? late[f] + ", unfinished" + (c.open ? ", with the course open" : "") : whole));
    if (l.length === whole) clues("form " + f, l.filter(q => q.t === "s"));
    if (l.length === whole) for (const s of c.sections) count("questions of section " + s.id + " in form " + f, l.filter(q => q.s === s.id).length, s.mock);
  }
  count("whole exam forms", Object.values(F).filter(l => l.length === whole).length, c.counts.forms);
  const all = [...Q, ...Object.values(F).flat()], bags = all.map(words);
  for (let i = 0; i < all.length; i++) for (let k = 0; k < i; k++) if (alike(bags[i], bags[k]) > .8) bad(name(all[i]) + ": it is nearly the same question as " + name(all[k]));

  for (const k of box.CARDS || []) {
    const at = "cards.js, flashcard " + k[0], v = (box.CARD_ANIM || {})[k[0]] || "";
    for (const i of [1, 2, 4, 5, 6]) if (!k[i]) bad(at + ": it needs its key, its value and its note in the two languages");
    if (!c.sections.some(s => s.id === k[3])) bad(at + ": there is no section " + k[3]);
    inEnglish(at, k[0] + " " + k[1] + " " + k[2]); sources(at, k.src);
    if (!v.startsWith("c-")) bad(at + ": the name of its animation has to start with c-");
  }
  for (const [id, [, ...steps]] of Object.entries(ANIM)) inEnglish(made.anim[id] + ", animation " + id, steps.map(s => [s[0], ...Object.values(s[2] || {}).filter(Boolean).flatMap(p => [p.name, p.sub].map(v => Array.isArray(v) ? v[0] : ""))].join(" ")).join(" "));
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
    // In a row the right option goes first, and the page shuffles them.
    clues("form " + form, rows.map(r => r.split("|")).filter(f => f.length === 7 && !/^(MATCH|ORDER) |\bTWO\b/.test(f[1])).map(f => ({ o: f.slice(2, 6), a: [0] })));
    rows.forEach((row, i) => {
      const f = row.split("|");
      if (f.length !== 7 || f.some(x => !x)) bad("form " + form + ", row " + (i + 1) + ": it does not have its seven fields");
      if (!slugs.has(f[0])) bad("form " + form + ", row " + (i + 1) + ": the case " + f[0] + " does not exist");
      if (f[1] && f[1].startsWith("MATCH ") && f[1].slice(f[1].lastIndexOf(":") + 1).split("/").length !== 4) bad("form " + form + ", row " + (i + 1) + ": a matching question without its four labels");
    });
  }
  clues("the check questions", [...Object.values(R.quiz).flat(), ...W.extraQuiz].map(q => ({ o: q.options, a: [q.correct] })));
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
  // Which file each question and each animation came from. An animation with the name of another one takes its place, and nobody would see it.
  const made = new Map(); made.anim = {};
  const mine = s => !OF || !/\/data\/([qv]-|cards\.js)/.test(s) || ["q-" + OF, "v-" + OF, OF].includes(path.posix.basename(s, ".js"));
  // anim.js gives the pieces that the animations are made of.
  for (const src of loaded.filter(s => (s === id + "/course.js" || s.startsWith(id + "/data/") || s === "engine/anim.js") && there(s) && mine(s))) {
    const file = path.posix.basename(src), old = { ...box.ANIM };
    try { vm.runInContext(read(src), box, { filename: src }); } catch (e) { bad(src + " does not run: " + e.message); }
    for (const q of [...(box.KQ || []), ...Object.values(box.FORMS || {}).flat()]) if (q && !made.has(q)) made.set(q, file);
    for (const [k, v] of Object.entries(box.ANIM || {})) if (old[k] !== v) { if (old[k]) bad(file + ": the animation " + k + " is also in " + made.anim[k]); made.anim[k] = file; }
    const twice = [...read(src).matchAll(/^\s*D\["([^"]+)"\]\s*=/gm)].map(m => m[1]).filter((k, i, l) => l.indexOf(k) !== i);
    for (const k of twice) bad(file + ": the animation " + k + " is there twice");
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
  if (c.parts.includes("entrenar")) {
    both("course.js, prumathe.lead", c.prumathe.lead);
    const R = box.RANKS || []; if (!R.length || R[0][0] !== 0 || R.some((r, i) => r.length !== 3 || !r[1] || !r[2] || SPANISH.test(r[2]) || (i && r[0] <= R[i - 1][0]))) bad("the ranks: they start at 0, go up, and have their two names");
    for (const k of ["ok", "ko"]) for (const x of (box.SAYS || {})[k] || []) both("SAYS." + k, x);
    if (c.sections.some(s => !s.w) && (c.sections.some(s => s.w) || !box.GUIDE)) bad("course.js: a weight is given for every section or for none, and with none the guide has the objectives");
  }
  if (c.parts.includes("simulacro")) {
    if (!(c.exam.line > 0)) bad("course.js: no exam.line, the pass line of this site");
    for (const k of ["lineNote", "note", ...(c.sections[0].w ? [] : ["mockNote"])]) both("course.js, exam." + k, c.exam[k]);
  }
  if (c.parts.includes("fichas")) for (const k of ["title", "ask", "source"]) both("course.js, cards." + k, (c.cards || {})[k]);
  if (c.prumathe.url !== PRUMATHE + id + "-from-scratch/") bad("course.js: prumathe.url is not the workers.dev address of its Prumathe course");
  // A part is there only with its content, and content only with its part.
  const has = p => c.parts.includes(p), G = box.GUIDE;
  const needs = [["entrenar", (box.KQ || []).length], ["fichas", (box.CARDS || []).length], ["casos", box.CCDAK_COURSE], ["guia", G || box.CCDAK_COURSE], ["modelos", there(id + "/labs.js")], ["labs", box.WORKBOOK]];
  for (const [p, content] of needs) if (has(p) !== !!content) bad(content ? "it has the content of the part " + p + ", and course.js does not list it" : "course.js lists the part " + p + ", and it has no content");
  for (const p of ["inicio", "simulacro", "repaso", "tiempo", "libro"]) if (has(p) && !has("entrenar")) bad("course.js lists the part " + p + ", which needs entrenar");
  bank(c, box, count); animations(box, c.bank && made);
  if (c.bank) planned(c, box, made, count);
  if (c.bank && OF) summary(c, box, made);
  if (has("casos")) casebook(c, box, count);
  if (G) guide(c, box, count);
  return c;
}

// With --of: what the part has, and what its writer still has to look at. These are not problems.
const notes = [];
function summary(c, box, made) {
  const p = c.bank[OF] || (c.forms || {})[OF], l = [...(box.KQ || []), ...Object.values(box.FORMS || {}).flat()].filter(q => made.get(q) === "q-" + OF + ".js");
  if (OF === "cards") return notes.push("cards.js: " + box.CARDS.length + " flashcards. " + c.sections.map(s => s.id + " " + box.CARDS.filter(k => k[3] === s.id).length).join(", ") + ".");
  if (!p) { bad("there is no part " + OF + ". The parts are " + [...Object.keys(c.bank), ...Object.keys(c.forms || {}), "cards"].join(", ")); return; }
  notes.push("q-" + OF + ".js: " + l.length + " questions of " + (p.to - p.from + 1) + ", " + l.filter(q => q.t === "m").length + " of them multiple choice.");
  if (p.form) notes.push("It has the places " + p.from + " to " + p.to + " of form " + p.form + ". By section: " + Object.entries(p.owes).map(([s, n]) => s + " " + l.filter(q => q.s === s).length + " of " + n).join(", ") + ".");
  const goals = Object.values(box.GUIDE.sections).flat().flatMap(([n, , list]) => list.length ? list.map(x => x[0]) : [n]).filter(n => covers(p, n));
  notes.push("By objective: " + goals.map(n => n + " " + l.filter(q => q.obj === n).length).join(", ") + ".");
  const long = l.filter(q => q.t === "s" && q.o.every((x, i) => i === q.a[0] || x.length < q.o[q.a[0]].length)).length;
  notes.push("The right option is the longest one in " + long + " of " + l.filter(q => q.t === "s").length + " single choice questions: by chance it would be 1 in 4.");
}

// Every folder of site/ is a course, except the engine.
const ids = fs.readdirSync(SITE, { withFileTypes: true }).filter(e => e.isDirectory() && e.name !== "engine").map(e => e.name).sort();
const courses = ids.map(course).filter(Boolean);
where = "";

// With --of, only what is said of the files of that part.
if (OF) {
  const mine = problems.filter(p => ["q-" + OF + ".js", "v-" + OF + ".js", ...(OF === "cards" ? ["cards.js"] : []), "there is no part"].some(f => p.includes(f)) && !/questions, and course\.js says/.test(p));
  for (const p of [...mine, ...(mine.some(x => x.includes("does not run")) ? [] : notes)]) console.log(p);
  console.log(mine.length ? mine.length + (mine.length === 1 ? " problem." : " problems.") : "No problem in the part " + OF + ". The whole site is checked with python tools/verify.py.");
  process.exit(mine.length ? 1 : 0);
}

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
