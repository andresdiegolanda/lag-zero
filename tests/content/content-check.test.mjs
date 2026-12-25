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

function check(breakIt = () => {}) {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), "lag-zero-"));
  try {
    fs.cpSync(path.join(ROOT, "site"), site, { recursive: true });
    const at = file => path.join(site, file);
    breakIt({
      change: (file, from, to) => { const text = fs.readFileSync(at(file), "utf8"); assert.ok(text.includes(from), file + " has " + from); fs.writeFileSync(at(file), text.replace(from, to)); },
      remove: file => fs.rmSync(at(file)),
      add: (file, text) => { fs.mkdirSync(path.dirname(at(file)), { recursive: true }); fs.writeFileSync(at(file), text); },
    });
    const run = spawnSync(process.execPath, [path.join(ROOT, "tools/content-check.mjs"), site], { encoding: "utf8" });
    return { code: run.status, text: run.stdout + run.stderr };
  } finally { fs.rmSync(site, { recursive: true, force: true }); }
}
const fails = (name, breakIt, says) => test(name, () => { const { code, text } = check(breakIt); assert.equal(code, 1, text); assert.match(text, says); });

test("the site as it is passes, with every course", () => { const { code, text } = check(); assert.equal(code, 0, text); assert.match(text, /Apache Kafka \(.*Spring, in preparation \(/); });

fails("a course page that loads a data file that does not exist", s => s.remove("kafka/data/v-fund.js"), /site\/kafka: index\.html loads kafka\/data\/v-fund\.js, which does not exist/);
fails("the same, in the other course", s => s.remove("spring/data/guide.js"), /site\/spring: index\.html loads spring\/data\/guide\.js, which does not exist/);
fails("a data file that no course page loads", s => s.add("spring/data/q-core.js", "window.KQ = [];\n"), /site\/spring: no script tag in its index\.html loads spring\/data\/q-core\.js/);
fails("a course that the main page does not list", s => s.change("index.html", '<script src="spring/course.js"></script>\n', ""), /site\/index\.html: it does not list the course spring/);
fails("a course with no page", s => s.add("other/course.js", "window.COURSE = {};\n"), /site\/other: its index\.html is missing/);
fails("two courses with the same storage key", s => s.change("spring/course.js", '"lagzero.spring.v1"', '"lagzero.v1"'), /two storage keys are the same/);
fails("a course on the key of the language", s => s.change("spring/course.js", '"lagzero.spring.time.v1"', '"lagzero.lang"'), /two storage keys are the same/);
fails("the Kafka progress under another key", s => s.change("kafka/course.js", 'state: "lagzero.v1"', 'state: "lagzero.kafka.v1"'), /site\/kafka\/course\.js: keys\.state is not lagzero\.v1/);
fails("the Kafka time under another key", s => s.change("kafka/course.js", 'time: "lagzero.time.v1"', 'time: "lagzero.kafka.time.v1"'), /site\/kafka\/course\.js: keys\.time is not lagzero\.time\.v1/);
fails("a part with no content", s => s.change("spring/course.js", 'parts: ["guia"]', 'parts: ["guia", "fichas"]'), /site\/spring: course\.js lists the part fichas, and it has no content/);
fails("a count that is not the one of course.js", s => s.change("kafka/course.js", "questions: 146", "questions: 147"), /site\/kafka: questions: 146, and course\.js says 147/);
fails("an objective that lacks a language", s => s.change("spring/data/guide.js", '"Write tests with JUnit 5"', '""'), /site\/spring: the guide, objective 4\.1\.1: it needs its two languages/);
fails("the domain that a corporate network blocks", s => s.change("spring/course.js", "prumathe.andresdiegolanda.workers.dev", "prumathe.com"), /site\/spring\/course\.js: it names prumathe\.com/);
