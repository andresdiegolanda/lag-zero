// Looks at the animations of one data file as the browser draws them. Run by hand: it is not in the one command (T08).
// node tools/anim-look.mjs spring/data/v-mvc.js [--pictures]
// It measures every step in the two languages, and prints one line for each text that leaves its box or the drawing, or that lies over another
// text or another box. With --pictures it leaves one picture for each animation and language in tmp/anim/, with all its steps.
// It needs Chrome, and the package puppeteer-core in a folder that NODE_PATH names. CHROME says where Chrome is, when it is not in its usual place.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), [file, pictures] = process.argv.slice(2);
if (!file || !fs.existsSync(path.join(ROOT, "site", file))) { console.log("Which file? For example: node tools/anim-look.mjs spring/data/v-mvc.js"); process.exit(1); }
let puppeteer;
try { puppeteer = createRequire(import.meta.url)("puppeteer-core"); } catch (e) { console.log("puppeteer-core is missing: set NODE_PATH to the node_modules folder that has it."); process.exit(1); }
puppeteer = puppeteer.launch ? puppeteer : puppeteer.default;
const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(p => p && fs.existsSync(p));
if (!chrome) { console.log("Chrome is missing: set CHROME to its path."); process.exit(1); }

const names = [...fs.readFileSync(path.join(ROOT, "site", file), "utf8").matchAll(/^\s*D\["([^"]+)"\]\s*=/gm)].map(m => m[1]);
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
let found = 0, steps = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto(pathToFileURL(path.join(ROOT, "site", file.split("/")[0], "index.html")).href, { waitUntil: "load" });
  await page.addStyleTag({ content: "*{transition:none!important}.look{display:grid;grid-template-columns:repeat(2,660px);gap:14px;padding:14px;width:1360px;background:var(--bg)}.look .anim{margin:0}.look .anim .row{display:none}" });
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(ok => setTimeout(ok, 5000))]));
  for (const id of names) for (const lang of ["es", "en"]) {
    const said = await page.evaluate((id, lang) => {
      window.LANG = lang;
      const n = window.ANIM[id].length - 1, sheet = document.createElement("div"), out = [];
      sheet.className = "look"; document.body.replaceChildren(sheet);
      const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      for (let i = 0; i < n; i++) {
        const node = window.animPlayer(id, { full: true, from: i }).node; sheet.append(node);
        const svg = node.querySelector("svg").getBoundingClientRect(), pieces = [...node.querySelectorAll(".ap")];
        const texts = pieces.flatMap(p => [...p.querySelectorAll("text")].filter(t => t.textContent).map(t => ({ p, t: t.textContent, r: t.getBoundingClientRect() })));
        const boxes = pieces.filter(p => !p.classList.contains("a-lane") && p.querySelector("rect")).map(p => ({ p, r: p.querySelector("rect").getBoundingClientRect() }));
        const say = (x, what) => out.push(id + ", " + lang + ", step " + (i + 1) + ": \"" + x.t + "\" " + what);
        texts.forEach((x, k) => {
          const own = boxes.find(b => b.p === x.p);
          if (x.r.left < svg.left || x.r.right > svg.right || x.r.top < svg.top || x.r.bottom > svg.bottom) say(x, "leaves the drawing");
          if (own && (x.r.left < own.r.left + 2 || x.r.right > own.r.right - 2)) say(x, "leaves its box");
          for (const y of texts.slice(k + 1)) if (y.p !== x.p && hit(x.r, y.r)) say(x, "lies over \"" + y.t + "\"");
          for (const b of boxes) if (b.p !== x.p && hit(x.r, b.r)) say(x, "lies over another box");
        });
      }
      return { out, n };
    }, id, lang);
    steps += said.n; found += said.out.length; said.out.forEach(x => console.log(x));
    if (pictures) { const dir = path.join(ROOT, "tmp/anim"); fs.mkdirSync(dir, { recursive: true }); await (await page.$(".look")).screenshot({ path: path.join(dir, id + "-" + lang + ".png") }); }
  }
} finally { await browser.close(); }
console.log(found ? found + " to look at, in " + steps + " steps." : names.length + " animations, " + steps + " steps with the two languages: no text leaves its place." + (pictures ? " The pictures are in tmp/anim/." : ""));
process.exit(found ? 1 : 0);
