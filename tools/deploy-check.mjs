// The check of the deployment configuration (record 0005, step 4). Run by tools/verify.py.
// It reads wrangler.jsonc and package.json and prints one line for each problem. It deploys nothing.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const bad = text => problems.push(text);
const read = name => fs.readFileSync(path.join(ROOT, name), "utf8").replace(/^﻿/, "");
const there = name => fs.existsSync(path.join(ROOT, name));

let config = {};
try { config = JSON.parse(read("wrangler.jsonc")); }
catch (error) { bad("wrangler.jsonc: it is missing or it is not plain JSON. It carries no comments, because this check reads it (" + error.message + ")"); }
const assets = config.assets || {}, vars = config.vars || {};

if (config.name !== "lag-zero") bad("wrangler.jsonc: name is not \"lag-zero\", and the Worker in Cloudflare has to carry the same name");
if (config.main !== "worker/index.mjs" || !there("worker/index.mjs")) bad("wrangler.jsonc: main is not worker/index.mjs, or that file is missing");
if (assets.directory !== "./site" || !there("site/index.html")) bad("wrangler.jsonc: assets.directory is not ./site, or site/index.html is missing");
if (assets.binding !== "ASSETS") bad("wrangler.jsonc: assets.binding is not ASSETS, the name the Worker asks its files by");
if (assets.run_worker_first !== true) bad("wrangler.jsonc: assets.run_worker_first is not true, so a file could go out without passing through the Worker");
if (config.workers_dev !== true) bad("wrangler.jsonc: workers_dev is not true, and the site lives on its workers.dev address");
if (config.preview_urls !== false) bad("wrangler.jsonc: preview_urls is not false, and a preview address is another origin");
for (const key of ["route", "routes", "env"]) if (key in config) bad("wrangler.jsonc: " + key + " adds an address or an environment that record 0001 does not have");

const origin = /^https:\/\/lag-zero\.[a-z0-9-]+\.workers\.dev$/;
if (!origin.test(vars.APP_ORIGIN || "")) bad("wrangler.jsonc: APP_ORIGIN is not the workers.dev address of lag-zero");
if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(vars.ACCESS_TEAM_URL || "")) bad("wrangler.jsonc: ACCESS_TEAM_URL is not the address of an Access team");
// Until the Access application exists (T09) the audience is empty, and the Worker serves nothing without it.
const waiting = vars.ACCESS_AUD === "";
if (!waiting && !/^[a-f0-9]{64}$/.test(vars.ACCESS_AUD || "")) bad("wrangler.jsonc: ACCESS_AUD is not the audience of an Access application (64 hexadecimal digits)");
const extra = Object.keys(vars).filter(k => !["APP_ORIGIN", "ACCESS_TEAM_URL", "ACCESS_AUD"].includes(k));
if (extra.length) bad("wrangler.jsonc: vars has " + extra.join(", ") + ". It holds the three values of record 0002 and nothing else: a secret never goes there");

let pack = {};
try { pack = JSON.parse(read("package.json")); } catch { bad("package.json is missing, or it is not JSON"); }
if (!(pack.dependencies || {}).jose) bad("package.json: jose is not among the dependencies, and the Worker checks the token with it");
if (!(pack.devDependencies || {}).wrangler) bad("package.json: wrangler is not among the development dependencies, and the deploy runs it");
if (!there("package-lock.json")) bad("package-lock.json is missing, so two installs could bring different versions");

for (const p of problems) console.log(p);
if (problems.length) { console.log(problems.length + (problems.length === 1 ? " problem." : " problems.")); process.exit(1); }
console.log("Deployment configuration whole: every file passes through the Worker, on one address" + (waiting ? ". ACCESS_AUD is empty until T09, and the Worker serves nothing without it." : ", with the audience of its Access application."));
