// Lag Zero: the engine of every course, in Spanish and in English. The course is window.COURSE, which its page sets first (course.js).
// Progress is stored in the browser, under the keys of the course.
(() => {
  "use strict";
  const el = window.el, t = window.t, $ = s => document.querySelector(s);
  const C = window.COURSE, SECS = window.SECS || C.sections, CARDS = window.CARDS || [], has = part => C.parts.includes(part);
  // OLD is an earlier key of the course: it is read once so that nothing done is lost.
  const KEY = C.keys.state, OLD = C.keys.old, TKEY = C.keys.time, IDLE = 120000;
  // PACE: the seconds for each question in the exam.
  const PACE = Math.round(C.exam.minutes * 60 / C.exam.questions);
  const QS = window.KQ || [], cnt = {};
  // The id of a question is its section and its number. A bank written in several files gives the id in each question; otherwise it is its place.
  QS.forEach(q => { cnt[q.s] = (cnt[q.s] || 0) + 1; q.id = q.id || q.s + cnt[q.s]; });
  const SEC = Object.fromEntries(SECS.map(s => [s.id, s]));
  let S = { v: 1, ts: 0, xp: 0, q: {}, streak: 0, last: "", best: 0, mocks: [], boss: {}, cards: {}, daily: "" };
  // redraw draws the current screen again without losing its state: it is what a change of language calls.
  let cur = null, stop = [], redraw = null;

  const day = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const sh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = id => (S.q[id] && S.q[id].b) || 0;
  const inSec = sid => QS.filter(q => q.s === sid);
  const lagOf = sid => inSec(sid).filter(q => box(q.id) < 3).length;
  const totalLag = () => QS.filter(q => box(q.id) < 3).length;
  const sname = s => t(s.n, s.en);
  const pc = n => t(n + " %", n + "%");
  const sep = () => t(" de ", " of ");
  const expl = q => t(q.e, q.x);
  // What a section counts for. An exam that publishes no weight has no s.w: there it is the share that this site gives it in a random mock,
  // and what the page shows is how many objectives it has in the guide.
  const goals = s => window.GUIDE.sections[s.id].reduce((n, g) => n + (g[2].length || 1), 0);
  const weight = s => s.w || s.mock;
  const shareOf = s => s.w ? pc(s.w) + t(" del examen", " of the exam") : t(goals(s) + " objetivos", goals(s) + " objectives");
  const topics = s => s.obj ? t(s.obj, s.objEn) : window.GUIDE.sections[s.id].map(g => t(...g[1]));
  // The boss of a section: 10 questions, or all of them in a section that has fewer, and 8 of each 10 to win. A section still being written has none.
  const bossN = sid => Math.min(10, inSec(sid).length), bossMin = sid => Math.ceil(bossN(sid) * .8), hasBoss = sid => inSec(sid).length >= 8;
  const bossTen = SECS.every(s => inSec(s.id).length >= 10);
  // How many questions a random mock has: fewer than the exam only while the bank is being written.
  const mockN = () => SECS.reduce((a, s) => a + Math.min(s.mock, inSec(s.id).length), 0);
  const isWhole = f => !!(window.FORMS && window.FORMS[f]) && window.FORMS[f].length === C.exam.questions;
  const SAYS = window.SAYS || {};
  const OKS = SAYS.ok || [["Confirmado por todo el ISR.", "Acknowledged by the whole ISR."], ["Committed offset.", "Offset committed."], ["Entró al log.", "Appended to the log."], ["Líder y followers de acuerdo.", "Leader and followers agree."], ["Esta ya no suma lag.", "This one no longer adds lag."]];
  const KOS = SAYS.ko || [["NotEnoughReplicas: esta no pasó.", "NotEnoughReplicas: this one did not make it."], ["Rebalance. A repasarla.", "Rebalance. Back to review."], ["Fue a la dead letter queue.", "Sent to the dead letter queue."], ["Reintento programado.", "Retry scheduled."]];
  const NAV = { inicio: ["Inicio", "Home"], casos: ["Casos", "Cases"], entrenar: ["Entrenar", "Train"], simulacro: ["Exámenes", "Exams"], labs: ["Labs", "Labs"], guia: ["Guía", "Guide"], repaso: ["Repaso", "Review"], modelos: ["Modelos", "Models"], fichas: ["Fichas", "Flashcards"], libro: ["Libro", "Book"], tiempo: ["Tiempo", "Time"] };
  const ACTS = { ronda: ["Rondas por sección", "Section rounds"], jefe: ["Jefes", "Bosses"], subita: ["Muerte súbita", "Sudden death"], diario: ["Desafío del día", "Daily challenge"], repaso: ["Repaso", "Review"], simulacro: ["Simulacros", "Mock exams"], modelos: ["Modelos", "Models"], fichas: ["Fichas", "Flashcards"], libro: ["Mapa del libro", "Book map"], casos: ["Casos", "Casebook"], labs: ["Laboratorio", "Lab bench"], guia: ["Guía de campo", "Field guide"], otros: ["Inicio y menús", "Home and menus"] };
  const fmt = x => { x = Math.round(x); if (x < 60) return x + " s"; const m = Math.floor(x / 60); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " min"; };

  function loadLocal() { try { const r = localStorage.getItem(KEY) || (OLD && localStorage.getItem(OLD)); if (r) { const o = JSON.parse(r); if (o && o.v === 1) S = Object.assign(S, o); } } catch (e) { /* no storage: it goes on in memory */ } }
  function save() {
    S.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ }
    header();
  }
  const rank = () => { let r = RANKS[0], nx = null; for (const x of RANKS) { if (S.xp >= x[0]) r = x; else { nx = x; break; } } return { name: t(r[1], r[2]), from: r[0], next: nx }; };
  function touch() { const d = day(); if (S.last === d) return; const y = new Date(); y.setDate(y.getDate() - 1); S.streak = S.last === day(y) ? S.streak + 1 : 1; S.last = d; }
  // The day of the first right answer of a question that is not mastered yet, or "" when it has none. What was saved before that day was kept has the time of its last answer.
  const since = r => r.d !== undefined ? r.d : r.b >= 2 ? day(new Date(r.t)) : "";
  // Right once, and another day already: one more right answer masters it.
  const ripe = q => { const r = S.q[q.id]; return !!r && r.b === 2 && since(r) !== "" && since(r) !== day(); };
  // A question is mastered with two right answers in a row, on two days and with no tip.
  // tip: the reader asked for a tip. The question gives half, stays out of the missed ones, and is no nearer to being mastered.
  function grade(q, ok, combo, tip) {
    const r = S.q[q.id] || (S.q[q.id] = { b: 0, n: 0, k: 0 });
    const d = since(r); r.n++; if (ok) r.k++;
    if (!ok) { r.b = 1; r.d = ""; } else if (tip) { r.b = Math.max(r.b, 2); r.d = d; } else if (r.b < 3) { r.b = d && d !== day() ? 3 : 2; r.d = d || day(); }
    r.t = Date.now();
    let g = 0; if (ok) { g = 10 + Math.min(10, 2 * Math.max(0, combo - 1)); if (tip) g = Math.round(g / 2); S.xp += g; }
    touch(); return g;
  }
  function pickQs(sid, n) {
    const pool = sid ? inSec(sid) : QS, by = b => sh(pool.filter(q => box(q.id) === b));
    const old = by(3).sort((a, b) => ((S.q[a.id] || {}).t || 0) - ((S.q[b.id] || {}).t || 0));
    const once = by(2); return [...by(1), ...by(0), ...once.filter(ripe), ...once.filter(q => !ripe(q)), ...old].slice(0, n);
  }
  const toast = m => { const n = el("div", { class: "toast", role: "status" }, m); document.body.append(n); setTimeout(() => n.remove(), 3200); };

  // Time spent. It is counted in seconds, with the page visible and with recent activity (IDLE). It is stored only in localStorage, under TKEY.
  // T is the last value stored or read; P is what was added since then. On saving, P is added over whatever is in storage,
  // so two tabs open at once do not overwrite each other.
  const tz = () => ({ v: 1, since: day(), total: 0, days: {}, act: {}, sec: {}, q: {} });
  const bump = (o, k, x) => { o[k] = (o[k] || 0) + x; };
  let T = tz(), P = null, actNow = "otros", secNow = "", qAcc = 0, lastInput = Date.now(), lastTick = Date.now(), carry = 0, unsaved = 0, lastMin = -1, timeView = null;
  function plus(a, b) {
    a.total += b.total; for (const k in b.act) bump(a.act, k, b.act[k]); for (const k in b.sec) bump(a.sec, k, b.sec[k]);
    for (const d in b.days) { const D = a.days[d] || (a.days[d] = { t: 0, a: {} }); D.t += b.days[d].t; for (const k in b.days[d].a) bump(D.a, k, b.days[d].a[k]); }
    for (const k in b.q) { const Q = a.q[k] || (a.q[k] = { n: 0, t: 0 }); Q.n += b.q[k].n; Q.t += b.q[k].t; }
    return a;
  }
  // It returns null only when there is no storage. If the key does not exist, it returns an empty record.
  function readTime() { try { const r = localStorage.getItem(TKEY); if (r === null) return tz(); const o = JSON.parse(r); return o && o.v === 1 ? Object.assign(tz(), o) : tz(); } catch (e) { return null; } }
  function saveTime() {
    if (!P) return;
    T = plus(readTime() || T, P); P = null; unsaved = 0;
    try { localStorage.setItem(TKEY, JSON.stringify(T)); } catch (e) { /* no storage: it stays in memory */ }
  }
  const todaySecs = () => { const d = day(); return ((T.days[d] || {}).t || 0) + ((P && P.days[d] || {}).t || 0); };
  function timeTick() {
    if (!has("tiempo")) return;
    const now = Date.now(), dt = Math.min(Math.max(now - lastTick, 0), 5000); lastTick = now;
    if (document.visibilityState !== "visible" || now - lastInput > IDLE) return;
    carry += dt; const x = Math.floor(carry / 1000); if (!x) return; carry -= x * 1000;
    const d = day(); P = P || tz(); P.total += x;
    const D = P.days[d] || (P.days[d] = { t: 0, a: {} }); D.t += x; bump(D.a, actNow, x); bump(P.act, actNow, x); if (secNow) bump(P.sec, secNow, x);
    qAcc += x; unsaved += x; if (unsaved >= 15) saveTime();
    const secs = todaySecs(), txt = fmt(secs), m = Math.floor(secs / 60);
    document.querySelectorAll(".tlive").forEach(n => { if (n.textContent !== txt) n.textContent = txt; });
    if (m !== lastMin) { lastMin = m; if (timeView) timeView(); }
  }

  // Fixed texts of the page (navigation, footer) in the active language. The navigation has the parts of the course, and no other.
  function chrome() {
    const nav = $("#nav"); nav.setAttribute("aria-label", t("Secciones", "Sections"));
    nav.replaceChildren(el("a", { class: "up", href: "../index.html" }, t("Cursos", "Courses")),
      // A link to the view that is already open does not change the hash: it is drawn again by hand (it is how a round or a result is left).
      ...C.parts.map(p => el("a", { href: "#" + p, onclick: () => { if (location.hash === "#" + p) route(); } }, t(...NAV[p]))));
    tab();
    const sub = $("#sub"); if (sub) sub.textContent = t(...C.tagline);
    const foot = $("#foot"); if (foot) foot.textContent = t(...C.foot);
  }

  function header() {
    const h = $("#stats"); if (!h || !has("entrenar")) return;
    const r = rank();
    const pct = r.next ? Math.round(100 * (S.xp - r.from) / (r.next[0] - r.from)) : 100, left = r.next ? r.next[0] - S.xp : 0;
    h.replaceChildren(
      el("div", { class: "stat wide" }, el("small", {}, t("Rango", "Rank")), el("b", {}, r.name), el("div", { class: "bar thin", title: r.next ? t("Faltan " + left + " XP para " + r.next[1], left + " XP to go for " + r.next[2]) : t("Rango máximo", "Top rank") }, el("i", { style: "width:" + pct + "%" }))),
      el("div", { class: "stat" }, el("small", {}, "XP"), el("b", {}, S.xp)),
      el("div", { class: "stat" }, el("small", {}, t("Racha", "Streak")), el("b", {}, S.streak + " " + (S.streak === 1 ? t("día", "day") : t("días", "days")))),
      el("div", { class: "stat" }, el("small", {}, "Lag"), el("b", { class: totalLag() ? "" : "zero" }, totalLag())),
      el("div", { class: "stat", "aria-live": "off" }, el("small", {}, t("Hoy", "Today")), el("b", { class: "tlive" }, fmt(todaySecs()))));
  }

  // What a button does, over it: with the mouse, with the keyboard, and to a screen reader. A phone has neither
  // mouse nor keyboard: there the same words are written above the list (what).
  const WHAT = {
    train: () => t("Para aprender: 8 preguntas, primero las que fallaste. Sin límite de errores. Con la pista, la pregunta no suma para dominarla.", "To learn: 8 questions, first the ones you missed. No limit of mistakes. With the tip, a question does not count towards mastering it."),
    boss: () => bossTen ? t("Para comprobar que ya sabés: 10 al azar, con 3 vidas. Se gana con 8.", "To prove you know it: 10 at random, with 3 lives. You win with 8.")
      : t("Para comprobar que ya sabés: hasta 10 al azar, con 3 vidas. Se gana con 8 de cada 10.", "To prove you know it: up to 10 at random, with 3 lives. You win with 8 out of every 10."),
  };
  let hintN = 0;
  function hinted(kind, btn) { const id = "h" + (++hintN); btn.setAttribute("aria-describedby", id); return el("span", { class: "hinted" }, btn, el("span", { class: "tipbox", role: "tooltip", id }, WHAT[kind]())); }
  const whatList = () => el("p", { class: "fine touch" }, el("b", {}, t("Entrenar", "Train") + ". "), WHAT.train(), el("br", {}), el("b", {}, t("Jefe", "Boss") + ". "), WHAT.boss());

  const pru = p => C.prumathe.url + "lessons/" + p + "?lang=" + window.LANG;
  // The scene of the Prumathe course that explains an answer, from its place "lesson/scene".
  function explained(at) {
    const [slug, n] = at.split("/"), l = window.PRU_LESSONS[slug];
    return el("a", { href: pru(slug) + "&view=learn&step=" + (n - 1), target: "_blank", rel: "noopener" }, t("Leelo en Prumathe: ", "Read it on Prumathe: ") + t(l[0][0], l[0][1]) + " › " + t(l[n][0], l[n][1]));
  }
  function refs(q, withCase) {
    const kids = [], cslug = withCase && (q.c || (window.CASE_BY_P || {})[q.p.split("/")[0]]);
    if (cslug && window.caseTitle) kids.push(el("a", { href: "#caso-" + cslug }, t("Caso: ", "Case: ") + window.caseTitle(cslug)));
    if (q.l) kids.push(el("span", {}, t("Libro: sección ", "Book: section ") + q.l));
    kids.push(explained(q.p));
    return kids.length ? el("p", { class: "refs" }, kids) : null;
  }

  // Matching: each concept, in its fixed order, gets one of the four shuffled options. Option i goes with concept i.
  function matchWidget(q, onChange) {
    const order = sh(q.o.map((_, i) => i)), pickd = q.lab.map(() => -1); let locked = false, res = false;
    const hint = el("p", { class: "hint" }), list = el("div", { class: "opts" });
    const paint = () => {
      hint.textContent = t("Elegí qué corresponde a cada concepto", "Choose what goes with each concept");
      list.replaceChildren(...q.lab.map((lb, i) => el("div", { class: "mrow" + (res ? (pickd[i] === i ? " right" : " wrong") : "") }, el("b", {}, lb),
        el("select", { class: "sel", disabled: locked, "aria-label": lb, onchange: e => { pickd[i] = +e.target.value; if (onChange) onChange(); } },
          el("option", { value: "-1" }, "…"), order.map(k => el("option", { value: k, selected: pickd[i] === k }, q.o[k]))),
        res && pickd[i] !== i ? el("small", {}, t("corresponde: ", "goes with: ") + q.o[i]) : null)));
    };
    paint();
    return { node: el("div", {}, hint, list), repaint: paint, ready: () => pickd.every(v => v >= 0), check: () => pickd.every((v, i) => v === i), lock: () => { locked = true; res = true; paint(); }, press: () => {} };
  }
  function qWidget(q, onChange) {
    if (q.t === "x") return matchWidget(q, onChange);
    const isO = q.t === "o", items = sh(q.o.map((txt, i) => ({ txt, i }))), need = isO ? q.o.length : q.a.length;
    let sel = [], locked = false, res = false;
    const list = el("div", { class: "opts" }), hint = el("p", { class: "hint" });
    const paint = () => {
      hint.textContent = q.t === "m" ? t("Elegí " + need + " respuestas", "Choose " + need + " answers") : isO ? t("Tocá los pasos en el orden correcto", "Tap the steps in the right order") : t("Una sola respuesta", "One answer only");
      list.replaceChildren(...items.map((it, pos) => {
        const on = sel.includes(it.i); let cls = "opt" + (on ? " on" : "");
        if (res) { if (isO) cls += sel.indexOf(it.i) === it.i ? " right" : " wrong"; else if (q.a.includes(it.i)) cls += " right"; else if (on) cls += " wrong"; }
        return el("button", { class: cls, disabled: locked, onclick: () => toggle(it.i) },
          el("span", { class: "key" }, isO ? (on ? String(sel.indexOf(it.i) + 1) : String.fromCharCode(97 + pos)) : String(pos + 1)),
          el("span", { class: "otxt" }, it.txt), res && isO ? el("small", {}, t("va en el paso ", "goes in step ") + (it.i + 1)) : null);
      }));
    };
    const toggle = i => {
      if (locked) return;
      if (q.t === "s") sel = [i]; else sel = sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i];
      paint(); if (onChange) onChange();
    };
    paint();
    return { node: el("div", {}, hint, list), repaint: paint,
      ready: () => isO ? sel.length === need : sel.length > 0,
      check: () => isO ? sel.length === need && sel.every((v, k) => v === k) : sel.length === q.a.length && q.a.every(x => sel.includes(x)),
      lock: () => { locked = true; res = true; paint(); }, press: n => { const it = items[n - 1]; if (it) toggle(it.i); } };
  }

  // A round with feedback at once: train, review, boss, sudden death and daily challenge. cfg.title is a function, to follow the language.
  function runRound(cfg) {
    let i = 0, okN = 0, combo = 0, gained = 0, lives = cfg.lives || 0, done = false;
    const total = cfg.qs.length, lag0 = totalLag(), view = $("#view");
    actNow = cfg.act || "ronda"; secNow = "";
    if (!total) {
      redraw = () => view.replaceChildren(el("div", { class: "panel" }, el("h2", {}, cfg.title()), el("p", {}, t("No hay preguntas pendientes acá. Probá otra sección o un simulacro.", "Nothing pending here. Try another section or a mock exam.")), el("button", { class: "btn", onclick: () => go("inicio") }, t("Volver al inicio", "Back to home"))));
      redraw(); return;
    }
    const end = () => {
      cur = null; secNow = ""; let extra = 0, win = false; const shown = cfg.sudden ? okN + (done ? 1 : 0) : total;
      if (cfg.kind === "jefe") { win = okN >= bossMin(cfg.sid) && lives > 0; if (win && !S.boss[cfg.sid]) { S.boss[cfg.sid] = day(); extra = 100; } }
      if (cfg.kind === "subita" && okN > S.best) { S.best = okN; extra = 5 * okN; }
      if (cfg.kind === "diario" && S.daily !== day()) { S.daily = day(); extra = 50; }
      S.xp += extra; save();
      const d = lag0 - totalLag(), best = S.best;
      const msg = () => cfg.kind === "jefe" ? (win ? t("Jefe vencido. La partición " + SEC[cfg.sid].n + " es tuya.", "Boss defeated. The " + SEC[cfg.sid].en + " partition is yours.") : t("El jefe aguantó: hacen falta " + bossMin(cfg.sid) + " de " + bossN(cfg.sid) + " sin perder las 3 vidas.", "The boss held: you need " + bossMin(cfg.sid) + " out of " + bossN(cfg.sid) + " without losing all 3 lives."))
        : cfg.kind === "subita" ? t("Aguantaste " + okN + " seguidas. Tu mejor marca: " + best + ".", "You lasted " + okN + " in a row. Your best: " + best + ".")
        : t(okN + " de " + shown + " correctas.", okN + " of " + shown + " correct.");
      redraw = () => view.replaceChildren(el("div", { class: "panel center" }, el("h2", {}, cfg.title() + t(": resultado", ": result")), el("p", { class: "big" }, msg()),
        el("p", {}, t("Ganaste " + (gained + extra) + " XP. ", "You earned " + (gained + extra) + " XP. ") + (d > 0 ? t("El lag bajó " + d + ".", "Lag went down by " + d + ".") : d < 0 ? t("El lag subió " + (-d) + ": las que fallaste vuelven a la cola.", "Lag went up by " + (-d) + ": the ones you missed go back to the queue.") : t("El lag quedó igual.", "Lag stayed the same."))),
        el("div", { class: "row" }, el("button", { class: "btn", onclick: () => cfg.again() }, t("Otra ronda", "Another round")), el("button", { class: "btn ghost", onclick: () => go("inicio") }, t("Inicio", "Home")))));
      redraw();
      if (extra >= 100) toast(t("Logro: ", "Achievement: ") + msg());
    };
    const step = () => {
      if (i >= total || done) return end();
      const q = cfg.qs[i]; let res = null; secNow = q.s; qAcc = 0;
      const btn = el("button", { class: "btn", onclick: () => act() }), fb = el("div", { class: "fb", "aria-live": "polite" });
      let anim = null; const show = el("div", {});
      const tipBtn = cfg.tips && animHas(q.v) ? el("button", { class: "btn ghost", onclick: () => { anim = animPlayer(q.v); show.replaceChildren(anim.node); fill(); anim.node.scrollIntoView({ block: "nearest" }); } }) : null;
      const w = qWidget(q, () => { btn.disabled = !w.ready(); });
      // fill sets the texts that change with the language or with the answer, without rebuilding the screen.
      const fill = () => {
        w.repaint();
        btn.textContent = !res ? t("Confirmar", "Confirm") : done || i === total - 1 ? t("Ver resultado", "See the result") : t("Siguiente", "Next");
        btn.disabled = res ? false : !w.ready();
        if (tipBtn) { tipBtn.textContent = t("Pista (mitad de XP)", "Tip (half the XP)"); tipBtn.hidden = !!(res || anim); }
        if (anim) anim.repaint();
        if (res) { const ph = res.ok ? OKS[res.k % OKS.length] : KOS[res.k % KOS.length]; fb.replaceChildren(el("div", { class: "verdict " + (res.ok ? "ok" : "bad") }, el("b", {}, t(ph[0], ph[1]) + (res.ok ? "  +" + res.g + " XP" : "")), el("span", {}, expl(q))), refs(q) || ""); }
      };
      const act = () => {
        if (!res) {
          if (!w.ready()) return;
          const ok = w.check(); w.lock(); combo = ok ? combo + 1 : 0;
          const g = grade(q, ok, combo, !!anim); gained += g; if (ok) okN++; else if (cfg.lives) lives--;
          if ((cfg.sudden && !ok) || (cfg.lives && lives <= 0)) done = true;
          res = { ok, g, k: Math.floor(Math.random() * 20) };
          P = P || tz(); const pq = P.q[q.s] || (P.q[q.s] = { n: 0, t: 0 }); pq.n++; pq.t += qAcc; // pace: active time until the answer is confirmed
          if (anim) anim.open(); else if (animHas(q.v)) { anim = animPlayer(q.v, { full: true }); show.replaceChildren(anim.node); }
          save(); fill(); btn.focus();
        } else { i++; step(); }
      };
      const draw = () => {
        fill();
        view.replaceChildren(el("div", { class: "panel round" },
          el("div", { class: "rhead" }, el("b", {}, cfg.title()), el("span", {}, cfg.sudden ? t("Pregunta ", "Question ") + (i + 1) : (i + 1) + sep() + total),
            cfg.lives ? el("span", { class: "lives" }, t("Vidas ", "Lives ") + "●".repeat(lives) + "○".repeat(cfg.lives - lives)) : null, combo > 1 ? el("span", { class: "combo" }, t("Racha ×", "Streak ×") + combo) : null),
          el("div", { class: "bar" }, el("i", { style: "width:" + (100 * i / total) + "%" })),
          el("span", { class: "tag" }, sname(SEC[q.s])), el("h2", { class: "q" }, q.q), w.node,
          el("div", { class: "row" }, btn, tipBtn, el("button", { class: "btn ghost", onclick: () => { cur = null; go("inicio"); } }, t("Salir", "Quit"))), fb, show));
      };
      cur = { w, act }; redraw = draw; draw(); window.scrollTo(0, 0);
    };
    step();
  }
  const train = sid => runRound({ act: "ronda", title: () => t("Ronda: ", "Round: ") + sname(SEC[sid]), qs: pickQs(sid, 8), tips: true, again: () => train(sid) });
  const boss = sid => runRound({ act: "jefe", title: () => t("Jefe: ", "Boss: ") + sname(SEC[sid]), qs: sh(inSec(sid)).slice(0, 10), lives: 3, kind: "jefe", sid, again: () => boss(sid) });
  const sudden = () => runRound({ act: "subita", title: () => t("Muerte súbita", "Sudden death"), qs: sh(QS), sudden: true, kind: "subita", again: sudden });
  const review = () => runRound({ act: "repaso", tips: true, title: () => t("Repaso", "Review"), qs: [...sh(QS.filter(q => box(q.id) === 1)), ...sh(QS.filter(ripe)), ...sh(QS.filter(q => box(q.id) === 2 && !ripe(q)))].slice(0, 10), again: review });
  const daily = () => { let s = 0; for (const c of day()) s = (s * 31 + c.charCodeAt(0)) % 9973; const qs = []; for (let k = 0; k < 5; k++) qs.push(QS[(s + k * 37) % QS.length]); runRound({ act: "diario", tips: true, title: () => t("Desafío del día", "Daily challenge"), qs, kind: "diario", again: daily }); };

  // When to book the exam. A form is unseen only once, so what counts is the first attempt at each one, on two days, with a margin over the line.
  // The margin is of this site, and the page says so.
  const MARGIN = 85;
  function booking() {
    if (!isWhole("A") || !isWhole("B")) return "";
    const first = ["A", "B"].map(f => S.mocks.find(m => m.f === f));
    const rule = t("Para reservar fecha, este sitio mira solo el primer intento de las formas A y B, en días distintos y con " + MARGIN + " % o más cada uno: es la única vez que no conocés las preguntas. ", "To book a date, this site looks only at the first attempt at forms A and B, on different days and with " + MARGIN + "% or more in each one: it is the only time that you do not know the questions. ");
    if (first.every(m => m && m.p >= MARGIN) && first[0].d !== first[1].d) return rule + t("Ya los tenés: podés reservar.", "You have both: you can book.");
    if (first.every(m => !m || m.p >= MARGIN) && !(first[0] && first[1])) return rule + (first[0] ? t("Te falta la B, otro día.", "Form B is missing, on another day.") : first[1] ? t("Te falta la A, otro día.", "Form A is missing, on another day.") : t("Todavía no rendiste ninguna.", "You have not taken either yet."));
    return rule + t("Esta vez no se dio, y repetirlas no lo cambia. Seguí con lo flojo y medite después con un examen de práctica que no hayas visto.", "It did not work out this time, and repeating them does not change it. Go on with what is weak, and then measure yourself with a practice exam that you have not seen.");
  }

  // Mock exam: as many questions and minutes as the course says, with the share of each section, and no feedback until it is submitted.
  // A random one that the bank cannot fill yet is only practice: it passes nothing and says so.
  function mock(form) {
    const F = form && window.FORMS && window.FORMS[form], name = () => F ? t("Forma ", "Form ") + form : t("Simulacro aleatorio", "Random mock");
    const list = F ? sh(F) : sh(SECS.flatMap(s => sh(inSec(s.id)).slice(0, s.mock))), ws = list.map(q => qWidget(q, () => paint())), flags = {}, view = $("#view");
    let i = 0, left = C.exam.minutes * 60, sure = false;
    actNow = "simulacro"; secNow = "";
    const tick = setInterval(() => { left--; const c = $("#clock"); if (c) { c.textContent = clock(); c.classList.toggle("low", left < 300); } if (left <= 0) finish(); }, 1000);
    stop.push(() => clearInterval(tick));
    const clock = () => String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    const paint = () => {
      const q = list[i], missing = ws.filter(w => !w.ready()).length; secNow = q.s;
      cur = { w: ws[i], act: () => { if (i < list.length - 1) { i++; paint(); } } };
      ws[i].repaint();
      view.replaceChildren(el("div", { class: "panel round" },
        el("div", { class: "rhead" }, el("b", {}, name()), el("span", {}, (i + 1) + sep() + list.length), el("span", { id: "clock", class: "clock" + (left < 300 ? " low" : "") }, clock())),
        el("div", { class: "grid60" }, list.map((_, k) => el("button", { class: "g" + (k === i ? " cur" : "") + (ws[k].ready() ? " ans" : "") + (flags[k] ? " flag" : ""), onclick: () => { i = k; sure = false; paint(); }, "aria-label": t("Pregunta ", "Question ") + (k + 1) }, k + 1))),
        el("h2", { class: "q" }, q.q), ws[i].node,
        el("div", { class: "row" },
          el("button", { class: "btn ghost", disabled: i === 0, onclick: () => { i--; paint(); } }, t("Anterior", "Previous")),
          el("button", { class: "btn", disabled: i === list.length - 1, onclick: () => { i++; paint(); } }, t("Siguiente", "Next")),
          el("button", { class: "btn ghost", onclick: () => { flags[i] = !flags[i]; paint(); } }, flags[i] ? t("Quitar la marca", "Remove the flag") : t("Marcar para revisar", "Flag for review")),
          el("button", { class: "btn warn", onclick: () => { if (missing && !sure) { sure = true; paint(); } else finish(); } }, sure ? t((missing === 1 ? "Falta 1" : "Faltan " + missing) + ". Entregar igual", missing + " unanswered. Submit anyway") : t("Entregar", "Submit")))));
    };
    const finish = () => {
      clearInterval(tick); cur = null; secNow = "";
      const used = C.exam.minutes * 60 - left, answered = ws.filter(w => w.ready()).length;
      const by = {}; let ok = 0; const wrong = [];
      list.forEach((q, k) => { const good = ws[k].ready() && ws[k].check(); if (!F) grade(q, good, 1); by[q.s] = by[q.s] || [0, 0]; by[q.s][1]++; if (good) { ok++; by[q.s][0]++; } else wrong.push(q); });
      const whole = list.length === C.exam.questions;
      const pct = Math.round(100 * ok / list.length), pass = whole && pct >= C.exam.line;
      if (F) touch();
      S.mocks.push({ d: day(), p: pct, s: by, u: used, k: answered, f: form || "" }); if (pass) S.xp += 300; save();
      redraw = () => view.replaceChildren(el("div", { class: "panel" }, el("h2", {}, name() + ": " + pc(pct)),
        el("p", { class: "big" }, !whole ? t("Este simulacro tuvo " + list.length + " de las " + C.exam.questions + " preguntas del examen: el banco todavía se está escribiendo, y el resultado no dice si estás listo.", "This mock had " + list.length + " of the " + C.exam.questions + " questions of the exam: the bank is still being written, and the result does not say whether you are ready.") : pass ? t("Pasaste la línea de " + C.exam.line + " %. ", "You cleared the " + C.exam.line + "% line. ") : t("Todavía no. Las secciones flojas están abajo.", "Not yet. The weak sections are below.")),
        el("p", { class: "fine" }, t(...C.exam.lineNote)),
        booking() ? el("p", { class: "fine" }, booking()) : null,
        answered ? el("p", {}, t("Usaste " + fmt(used) + " de los " + C.exam.minutes + " minutos: " + Math.round(used / answered) + " s por pregunta respondida.", "You used " + fmt(used) + " of the " + C.exam.minutes + " minutes: " + Math.round(used / answered) + " s per answered question.")) : null,
        el("div", { class: "bysec" }, SECS.map(s => { const b = by[s.id] || [0, 0], p = b[1] ? Math.round(100 * b[0] / b[1]) : 0; return el("div", { class: "srow" }, el("span", {}, sname(s)), el("div", { class: "bar" }, el("i", { class: p < C.exam.line ? "lowb" : "", style: "width:" + p + "%" })), el("b", {}, b[0] + sep() + b[1])); })),
        el("h3", {}, wrong.length ? t("Las " + wrong.length + " que fallaste", "The " + wrong.length + " you missed") : t("Ninguna fallada", "None missed")),
        wrong.map(q => el("details", { class: "wr", ontoggle: e => { const d = e.currentTarget; if (d.open && animHas(q.v) && !d.querySelector(".anim")) d.append(animPlayer(q.v, { full: true }).node); } }, el("summary", {}, q.q), el("p", {}, el("b", {}, t("Respuesta: ", "Answer: ")), q.t === "x" ? q.lab.map((lb, n) => lb + " = " + q.o[n]).join(" · ") : q.t === "o" ? q.o.join(" → ") : q.a.map(x => q.o[x]).join(" · ")), el("p", {}, expl(q)), refs(q, true) || "")),
        el("div", { class: "row" }, F ? has("casos") && el("button", { class: "btn", onclick: () => go("casos") }, t("Volver a los casos", "Back to the cases")) : el("button", { class: "btn", onclick: () => go("repaso") }, t("Repasar las falladas", "Review the missed ones")), el("button", { class: "btn ghost", onclick: () => go("simulacro") }, t("Sala de examen", "Exam room")))));
      redraw(); window.scrollTo(0, 0);
    };
    redraw = paint; paint();
  }

  const V = {};
  V.inicio = () => {
    const lag = totalLag(), last = S.mocks[S.mocks.length - 1];
    const ready = Math.round(SECS.reduce((a, s) => a + (inSec(s.id).length ? weight(s) * (1 - lagOf(s.id) / inSec(s.id).length) : 0), 0) / SECS.reduce((a, s) => a + weight(s), 0) * 100);
    const due = QS.filter(q => box(q.id) === 1 || box(q.id) === 2).length;
    return el("div", {},
      el("section", { class: "hero" }, el("h1", {}, "Lag Zero"), el("p", {}, t("El tópico ", "The "), el("code", {}, C.exam.topic),
          t(" tiene " + SECS.length + " particiones y " + QS.length + " registros. Cada pregunta que dominás es un committed offset. El examen se rinde con el lag en cero.", " topic has " + SECS.length + " partitions and " + QS.length + " records. Every question you master is a committed offset. You sit the exam with lag at zero.")),
        !C.open && el("p", {}, el("b", {}, t("Curso en preparación. ", "Course in preparation. ")), t(...window.GUIDE.coming)),
        C.prumathe.open && el("div", { class: "row course" }, el("span", {}, t(...C.prumathe.lead)),
          el("a", { class: "btn sm", href: C.prumathe.url + "?lang=" + window.LANG, target: "_blank", rel: "noopener" }, t(...C.prumathe.name)),
          el("a", { class: "btn ghost sm", href: C.prumathe.url + "big-picture?lang=" + window.LANG, target: "_blank", rel: "noopener" }, t("Su panorama", "Its big picture"))),
        el("div", { class: "tiles" },
          el("div", { class: "tile" }, el("b", { class: lag ? "" : "zero" }, lag), el("small", {}, t("registros de lag", "records of lag"))),
          el("div", { class: "tile" }, el("b", {}, pc(ready)), el("small", {}, SECS[0].w ? t("preparación, pesada por sección", "readiness, weighted by section") : t("preparación, según los objetivos de cada sección", "readiness, by the objectives of each section"))),
          el("div", { class: "tile" }, el("b", {}, last ? pc(last.p) : t("sin rendir", "not taken")), el("small", {}, t("último simulacro", "last mock exam"))),
          el("div", { class: "tile" }, el("b", {}, S.best), el("small", {}, t("récord en muerte súbita", "sudden death record"))))),
      el("section", { class: "panel" }, el("h2", {}, t("El tópico, partición por partición", "The topic, partition by partition")),
        el("p", { class: "fine" }, t("Gris: sin ver. Rojo: fallada. Verde claro: acertada una vez. Verde: dominada, dos aciertos seguidos, en dos días distintos y sin pista.", "Grey: not seen. Red: missed. Light green: right once. Green: mastered, two right answers in a row, on two different days and with no tip.")),
        whatList(),
        SECS.map(s => el("div", { class: "prow" },
          el("div", { class: "pname" }, el("b", {}, sname(s)), el("small", {}, shareOf(s) + (S.boss[s.id] ? t(" · jefe vencido", " · boss defeated") : ""))),
          el("div", { class: "cells" }, inSec(s.id).map(q => el("span", { class: "rec b" + box(q.id), title: q.id }))),
          el("div", { class: "plag" }, el("b", { class: lagOf(s.id) ? "" : "zero" }, lagOf(s.id)), el("small", {}, "lag")),
          el("div", { class: "pact" }, hinted("train", el("button", { class: "btn sm", onclick: () => train(s.id) }, t("Entrenar", "Train"))), hasBoss(s.id) && hinted("boss", el("button", { class: "btn ghost sm", onclick: () => boss(s.id) }, t("Jefe", "Boss"))))))),
      el("section", { class: "modes" },
        has("casos") ? mode(t("Libro de casos", "Casebook"), t(C.counts.cases + " " + C.casebook[0] + " Llevás " + Object.values(S.cs || {}).filter(x => x.d).length + " cerrados.", C.counts.cases + " " + C.casebook[1] + " You have closed " + Object.values(S.cs || {}).filter(x => x.d).length + "."), t("Abrir los casos", "Open the cases"), () => go("casos")) : null,
        mode(t("Desafío del día", "Daily challenge"), S.daily === day() ? t("Hecho por hoy. Mañana hay otro.", "Done for today. There is another one tomorrow.") : t("Cinco preguntas, 50 XP de regalo y la racha sigue viva.", "Five questions, 50 bonus XP and the streak stays alive."), t("Jugar", "Play"), daily),
        mode(t("Repaso", "Review"), due ? t(due + " preguntas esperan consolidarse.", due + " questions are waiting to settle.") : t("Nada pendiente de repaso.", "Nothing pending for review."), t("Repasar", "Review"), review),
        mode(t("Muerte súbita", "Sudden death"), t("Todas las secciones mezcladas. Se termina con el primer error.", "All sections mixed. It ends at the first mistake."), t("A ver cuánto aguanto", "See how long I last"), sudden),
        mode(t("Sala de examen", "Exam room"), isWhole("A") && isWhole("B") ? t("Formas A y B y un simulacro aleatorio: " + C.exam.questions + " preguntas en " + C.exam.minutes + " minutos.", "Forms A and B and a random mock: " + C.exam.questions + " questions in " + C.exam.minutes + " minutes.") : t("Un simulacro aleatorio, con " + C.exam.minutes + " minutos. Las formas A y B se están escribiendo.", "A random mock, with " + C.exam.minutes + " minutes. Forms A and B are being written."), t("Entrar", "Enter"), () => go("simulacro"))),
      el("details", { class: "panel" }, el("summary", {}, t("Copia del progreso", "Progress backup")), backup()));
  };
  const mode = (h, d, b, fn) => el("div", { class: "mode" }, el("h3", {}, h), el("p", {}, d), el("button", { class: "btn", onclick: fn }, b));
  function backup() {
    const ta = el("textarea", { id: "bk", class: "bk", rows: 4, "aria-label": t("Progreso en texto", "Progress as text") }); ta.value = JSON.stringify(S);
    let sure = false; const rst = el("button", { class: "btn warn sm", onclick: () => { if (!sure) { sure = true; rst.textContent = t("Seguro: borrar todo", "Sure: erase everything"); return; } S = { v: 1, ts: 0, xp: 0, q: {}, streak: 0, last: "", best: 0, mocks: [], boss: {}, cards: {}, daily: "" }; save(); route(); } }, t("Empezar de cero", "Start from scratch"));
    return el("div", {}, el("p", { class: "fine" }, t("El progreso se guarda en este navegador. Para llevarlo a otro, copiá este texto y pegalo allá.", "Progress is saved in this browser. To take it to another one, copy this text and paste it there.")), ta,
      el("div", { class: "row" }, el("button", { class: "btn sm", onclick: () => { try { navigator.clipboard.writeText(ta.value).then(() => toast(t("Copiado", "Copied")), () => { ta.select(); }); } catch (e) { ta.select(); } } }, t("Copiar", "Copy")),
        el("button", { class: "btn ghost sm", onclick: () => { try { const o = JSON.parse(ta.value); if (o && o.v === 1) { S = Object.assign(S, o); save(); route(); toast(t("Progreso restaurado", "Progress restored")); } } catch (e) { toast(t("Ese texto no es una copia válida", "That text is not a valid backup")); } } }, t("Restaurar desde el texto", "Restore from the text")), rst));
  }
  V.entrenar = () => el("div", {}, el("section", { class: "panel" }, el("h2", {}, t("Entrenar por sección", "Train by section")),
    el("p", {}, t("Una ronda son 8 preguntas: primero las que fallaste, después las nuevas. " + (bossTen ? "El jefe son 10 al azar con 3 vidas; se vence con 8." : "El jefe son hasta 10 al azar con 3 vidas; se vence con 8 de cada 10."), "A round is 8 questions: first the ones you missed, then the new ones. " + (bossTen ? "The boss is 10 at random with 3 lives; you beat it with 8." : "The boss is up to 10 at random with 3 lives; you beat it with 8 out of every 10."))),
    SECS.map(s => el("div", { class: "prow" }, el("div", { class: "pname" }, el("b", {}, sname(s)), el("small", {}, s.w ? t(s.en + " · " + s.w + " %", s.w + "% of the exam") : t(s.en + " · ", "") + shareOf(s))),
      el("ul", { class: "obj" }, topics(s).map(o => el("li", {}, o))),
      el("div", { class: "plag" }, el("b", { class: lagOf(s.id) ? "" : "zero" }, lagOf(s.id)), el("small", {}, t("de ", "of ") + inSec(s.id).length)),
      el("div", { class: "pact" }, hinted("train", el("button", { class: "btn sm", onclick: () => train(s.id) }, t("Ronda de 8", "Round of 8"))), hasBoss(s.id) && hinted("boss", el("button", { class: "btn ghost sm", onclick: () => boss(s.id) }, S.boss[s.id] ? t("Jefe (vencido)", "Boss (defeated)") : t("Jefe", "Boss"))))))));
  V.simulacro = () => {
    const last = f => { const m = S.mocks.filter(x => (x.f || "") === f).pop(); return m ? t("Último: ", "Last: ") + pc(m.p) : t("Sin rendir", "Not taken"); };
    const card = (h, d, f) => el("div", { class: "mode" }, el("h3", {}, h), el("p", {}, d), el("p", { class: "fine" }, last(f)), el("button", { class: "btn", onclick: () => mock(f) }, t("Empezar", "Start")));
    // A fixed form is offered when it is whole. Until then its card says how much is written, and shows none of its questions.
    const fixed = (f, d) => isWhole(f) ? card(t("Forma ", "Form ") + f, d, f)
      : (window.FORMS || {})[f] ? el("div", { class: "mode" }, el("h3", {}, t("Forma ", "Form ") + f), el("p", {}, t("En preparación: " + window.FORMS[f].length + " de " + C.exam.questions + " preguntas escritas.", "In preparation: " + window.FORMS[f].length + " of " + C.exam.questions + " questions written."))) : null;
    return el("div", {}, el("section", { class: "panel" }, el("h2", {}, t("Sala de examen", "Exam room")),
      el("p", {}, t("Exámenes de " + C.exam.questions + " preguntas en " + C.exam.minutes + " minutos, sin corrección hasta entregar. Las formas A y B son fijas: guardalas sin ver hasta haber estudiado. El simulacro aleatorio se arma cada vez con el banco de Entrenar.", "Exams of " + C.exam.questions + " questions in " + C.exam.minutes + " minutes, with no feedback until you submit. Forms A and B are fixed: keep them unseen until you have studied. The random mock is built each time from the Train bank.")),
      el("p", { class: "fine" }, t(...C.exam.note)), booking() ? el("p", { class: "fine" }, booking()) : null),
      el("section", { class: "modes" },
        fixed("A", has("labs") ? t("Fija. Rendila de una sentada y después reproducí en el lab tus decisiones más flojas.", "Fixed. Take it in one sitting, then reproduce your weakest decisions in the lab.") : t("Fija. Rendila de una sentada y sin apuntes, y después leé en Prumathe lo que fallaste.", "Fixed. Take it in one sitting, without notes, then read on Prumathe what you missed.")),
        fixed("B", t("Fija. Rendila otro día y sin apuntes.", "Fixed. Take it on another day, without notes.")),
        card(t("Simulacro aleatorio", "Random mock"), t("Del banco de " + QS.length + " preguntas, " + (SECS[0].w ? "con el peso de cada sección: " : "según los objetivos de cada sección: ") + SECS.map(s => s.mock + " de " + s.n).join(", ") + ".", "From the bank of " + QS.length + " questions, " + (SECS[0].w ? "weighted by section: " : "by the objectives of each section: ") + SECS.map(s => s.mock + " from " + s.en).join(", ") + ".")
          + (mockN() < C.exam.questions ? t(" Hoy el banco alcanza para " + mockN() + " de " + C.exam.questions + ".", " Today the bank is enough for " + mockN() + " of " + C.exam.questions + ".") : ""), "")),
      C.exam.mockNote ? el("p", { class: "fine" }, t(...C.exam.mockNote)) : null,
      el("section", { class: "panel" }, el("h3", {}, t("Historial", "History")), S.mocks.length ? el("div", { class: "scroll" }, el("table", { class: "mini" }, el("tr", {}, el("th", {}, t("Fecha", "Date")), el("th", {}, t("Examen", "Exam")), el("th", {}, t("Puntaje", "Score")), el("th", {}, t("Tiempo", "Time")), SECS.map(s => el("th", {}, s.id))),
        S.mocks.slice().reverse().map(m => el("tr", {}, el("td", {}, m.d), el("td", {}, m.f ? t("Forma ", "Form ") + m.f : t("Aleatorio", "Random")), el("td", { class: m.p >= C.exam.line ? "y" : "n" }, pc(m.p)), el("td", {}, m.u != null ? fmt(m.u) : ""), SECS.map(s => el("td", {}, m.s[s.id] ? m.s[s.id][0] + "/" + m.s[s.id][1] : "")))))) : el("p", { class: "fine" }, t("Todavía no rendiste ninguno.", "You have not taken one yet."))));
  };
  V.repaso = () => { setTimeout(review, 0); return el("div", {}); };
  V.modelos = () => el("div", {}, el("section", { class: "panel" }, el("h2", {}, t("Modelos para tocar", "Hands-on models")), el("p", {}, t("Primero contestá la pregunta de cada modelo, mentalmente. Después mové las perillas y comprobalo.", "First answer the question of each model in your head. Then move the controls and check it."))),
    LABS.map(l => { const b = el("div", { class: "lab" }); const s = el("section", { class: "panel", id: "m-" + l.id }, el("span", { class: "tag" }, sname(SEC[l.sec])), el("h3", {}, l.title()), el("p", { class: "reto" }, l.reto()), b, el("p", { class: "refs" }, explained(window.PRU_AT.models[l.id]))); l.render(b); return s; }));
  V.fichas = () => {
    let f = "", idx = 0, shown = false, anim = null, tipped = false, of = ""; const wrap = el("div", {});
    const draw = () => {
      const pool = CARDS.filter(c => !f || c[3] === f).sort((a, b) => (S.cards[a[0]] || 0) - (S.cards[b[0]] || 0)), c = pool[idx % pool.length], known = pool.filter(x => S.cards[x[0]] > 0).length;
      // The animation of this card: a tip before it is turned, the whole of it after.
      const v = (window.CARD_ANIM || {})[c[0]];
      if (of !== c[0]) { of = c[0]; anim = null; tipped = false; }
      if (animHas(v) && shown) { if (!anim) anim = animPlayer(v, { full: true }); else anim.open(); } else if (!shown && !tipped) anim = null;
      if (anim) anim.repaint();
      const mark = v => { S.cards[c[0]] = v; if (v > 0) S.xp += tipped ? 1 : 2; save(); of = ""; idx = v > 0 ? idx : idx + 1; shown = false; draw(); };
      wrap.replaceChildren(el("section", { class: "panel" }, el("h2", {}, t(...C.cards.title)),
        el("p", { class: "fine" }, t(C.cards.source[0] + " Sabés " + known + " de " + pool.length + ".", C.cards.source[1] + " You know " + known + " of " + pool.length + ".")),
        el("div", { class: "chips" }, [["", t("Todas", "All")], ...SECS.filter(s => CARDS.some(x => x[3] === s.id)).map(s => [s.id, sname(s)])].map(o => el("button", { class: "chip" + (f === o[0] ? " on" : ""), onclick: () => { f = o[0]; idx = 0; shown = false; draw(); } }, o[1]))),
        el("button", { class: "card" + (shown ? " shown" : ""), onclick: () => { shown = !shown; draw(); }, "aria-label": t("Dar vuelta la ficha", "Flip the card") }, el("code", {}, t(c[0], c[6] || c[0])),
          shown ? el("b", {}, t(c[1], c[5] || c[1])) : el("span", {}, t(...C.cards.ask)), shown ? el("small", {}, t(c[2], c[4])) : null),
        shown ? el("p", { class: "refs" }, explained(window.PRU_AT.cards[c[0]])) : null,
        el("div", { class: "row" }, el("button", { class: "btn", disabled: !shown, onclick: () => mark(1) }, t("La sabía", "I knew it")), el("button", { class: "btn ghost", disabled: !shown, onclick: () => mark(-1) }, t("No la sabía", "I did not know it")),
          animHas(v) && !shown && !anim ? el("button", { class: "btn ghost", onclick: () => { tipped = true; anim = animPlayer(v); draw(); } }, t("Pista (mitad de XP)", "Tip (half the XP)")) : null),
        anim ? anim.node : null));
    };
    redraw = draw; draw(); return wrap;
  };
  V.libro = () => el("div", {}, el("section", { class: "panel" }, el("h2", {}, t("El libro contra el examen", "The book versus the exam")),
    el("p", {}, t(...C.book)),
    SECS.map(s => el("div", { class: "bk-sec" }, el("h3", {}, sname(s) + " · " + pc(s.w)),
      el("div", { class: "cols" }, el("div", {}, el("h4", {}, t("Qué entra", "What is covered")), el("ul", {}, t(s.obj, s.objEn).map(o => el("li", {}, o)))), el("div", {}, el("h4", {}, t("Qué leer en el libro", "What to read in the book")), el("ul", {}, t(s.libro, s.libroEn).map(o => el("li", {}, o))))),
      el("p", { class: "gap" }, el("b", {}, t("Ojo: ", "Watch out: ")), t(s.hueco, s.huecoEn)),
      el("p", { class: "refs" }, t("Verlo en movimiento, en los casos: ", "See it move, in the cases: "), window.casesOf(s.id).map((c, i) => [i ? " · " : "", el("a", { href: "#caso-" + c }, window.caseTitle(c))])),
      el("p", { class: "refs" }, [...new Set(inSec(s.id).map(q => q.p.split("/")[0]))].map(p => el("a", { href: pru(p), target: "_blank", rel: "noopener" }, "Prumathe: " + t(window.PRU_LESSONS[p][0][0], window.PRU_LESSONS[p][0][1]))))))));

  // Time view: totals, columns for the last 14 days, bars by activity and pace by section.
  V.tiempo = () => {
    const wrap = el("div", {}); let sure = false;
    const draw = () => {
      saveTime();
      const loc = window.LANG === "en" ? "en-GB" : "es", today = day();
      const days = []; for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const id = day(d); days.push({ id, d, s: (T.days[id] || {}).t || 0 }); }
      const week = days.slice(7).reduce((a, x) => a + x.s, 0), used = Object.values(T.days).filter(x => x.t > 0).length;
      const maxS = Math.max(...days.map(x => x.s)), maxI = days.findIndex(x => x.s === maxS);
      // Scale in minutes: the smallest step that leaves at most 4 ticks.
      const maxM = Math.max(1, Math.ceil(maxS / 60)), stepM = [1, 2, 5, 10, 15, 30, 60, 120, 240].find(v => maxM / v <= 4) || 480, topM = Math.ceil(maxM / stepM) * stepM, ticks = [];
      for (let m = 0; m <= topM; m += stepM) ticks.push(m);
      const tickLbl = m => m < 60 ? m + " min" : m % 60 ? Math.floor(m / 60) + " h " + (m % 60) : (m / 60) + " h";
      const h = x => x.s / (topM * 60) * 100, edge = i => i < 2 ? " l" : i > 11 ? " r" : "";
      const long = x => x.d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" });
      const since = new Date(T.since + "T12:00:00").toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric" });
      const tip = el("div", { class: "ttip", hidden: true });
      const show = (x, i) => { tip.replaceChildren(el("b", {}, fmt(x.s)), el("span", {}, long(x))); tip.className = "ttip" + edge(i); tip.style.left = ((i + .5) / 14 * 100) + "%"; tip.style.bottom = "calc(" + h(x) + "% + 8px)"; tip.hidden = false; };
      const hide = () => { tip.hidden = true; };
      const chart = el("div", { class: "tchart" },
        el("div", { class: "tyax", "aria-hidden": "true" }, ticks.map(m => el("span", { style: "bottom:" + (m / topM * 100) + "%" }, tickLbl(m)))),
        el("div", { class: "tarea" }, ticks.slice(1).map(m => el("i", { class: "tgl", style: "bottom:" + (m / topM * 100) + "%" })),
          el("div", { class: "tcols" }, days.map((x, i) => el("div", { class: "tcol", tabindex: "0", role: "img", "aria-label": long(x) + ": " + fmt(x.s), onpointerenter: () => show(x, i), onpointerleave: hide, onfocus: () => show(x, i), onblur: hide },
            x.s > 0 ? el("i", { style: "height:" + Math.max(1.5, h(x)) + "%" }) : null,
            i === maxI && maxS > 0 ? el("span", { class: "tval" + edge(i), style: "bottom:calc(" + h(x) + "% + 4px)" }, fmt(x.s)) : null))),
          tip),
        el("div", { class: "txax", "aria-hidden": "true" }, days.map(x => el("span", { class: x.id === today ? "now" : "" }, x.d.getDate()))));
      const acts = Object.entries(T.act).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]), actMax = acts.length ? acts[0][1] : 1;
      const tot = SECS.reduce((a, s) => { const Q = T.q[s.id] || { n: 0, t: 0 }; a.n += Q.n; a.t += Q.t; a.s += T.sec[s.id] || 0; return a; }, { n: 0, t: 0, s: 0 });
      const paceCell = Q => { const p = Q.n ? Math.round(Q.t / Q.n) : null; return el("td", { class: p > PACE ? "n" : "" }, p == null ? "" : p + " s" + (p > PACE ? t(" · sobre " + PACE + " s", " · over " + PACE + " s") : "")); };
      const tile = (v, l) => el("div", { class: "tile" }, v, el("small", {}, l));
      const rst = el("button", { class: "btn warn sm", onclick: () => { if (!sure) { sure = true; draw(); return; } T = tz(); P = null; carry = 0; unsaved = 0; sure = false; try { localStorage.removeItem(TKEY); } catch (e) { /* no storage */ } draw(); header(); } },
        sure ? t("Seguro: borrar el tiempo", "Sure: erase the time") : t("Borrar las métricas de tiempo", "Erase the time metrics"));
      wrap.replaceChildren(
        el("section", { class: "panel" }, el("h2", {}, t("Tiempo de uso", "Time spent")),
          el("div", { class: "tiles" },
            tile(el("b", { class: "tlive" }, fmt(todaySecs())), t("hoy", "today")),
            tile(el("b", {}, fmt(week)), t("últimos 7 días", "last 7 days")),
            tile(el("b", {}, fmt(T.total)), t("en total, desde el " + since, "in total, since " + since)),
            tile(el("b", {}, fmt(used ? T.total / used : 0)), t("promedio por día con uso (" + used + (used === 1 ? " día)" : " días)"), "average per day used (" + used + (used === 1 ? " day)" : " days)")))),
          el("h3", { class: "tsub" }, t("Tiempo por día, últimos 14 días", "Time per day, last 14 days")), chart,
          el("details", { class: "ttab" }, el("summary", {}, t("Ver como tabla", "View as table")),
            el("table", { class: "mini" }, el("tr", {}, el("th", {}, t("Día", "Day")), el("th", {}, t("Tiempo", "Time"))), days.slice().reverse().map(x => el("tr", {}, el("td", {}, long(x)), el("td", {}, fmt(x.s))))))),
        el("section", { class: "panel" }, el("h3", {}, t("En qué se fue el tiempo", "Where the time went")),
          acts.length ? el("div", { class: "tact" }, acts.map(([k, x]) => el("div", { class: "trow", title: pc(Math.round(100 * x / T.total)) + t(" del tiempo", " of the time") }, el("span", {}, t(...(ACTS[k] || [k, k]))), el("div", { class: "tm" }, el("i", { style: "width:" + (100 * x / actMax) + "%" })), el("b", {}, fmt(x)))))
            : el("p", { class: "fine" }, t("Todavía no hay tiempo registrado.", "No time recorded yet."))),
        el("section", { class: "panel" }, el("h3", {}, t("Ritmo por sección", "Pace by section")),
          el("div", { class: "scroll" }, el("table", { class: "mini" },
            el("tr", {}, el("th", {}, t("Sección", "Section")), el("th", {}, t("Tiempo en preguntas", "Time on questions")), el("th", {}, t("Respondidas en rondas", "Answered in rounds")), el("th", {}, t("Ritmo", "Pace"))),
            SECS.map(s => { const Q = T.q[s.id] || { n: 0, t: 0 }; return el("tr", {}, el("td", {}, sname(s)), el("td", {}, fmt(T.sec[s.id] || 0)), el("td", {}, Q.n), paceCell(Q)); }),
            el("tr", {}, el("th", {}, "Total"), el("th", {}, fmt(tot.s)), el("th", {}, tot.n), paceCell(tot)))),
          el("p", { class: "fine" }, t("El ritmo es el tiempo activo entre que aparece una pregunta y la confirmás, en las rondas. La referencia son " + PACE + " s por pregunta: " + C.exam.questions + " preguntas en " + C.exam.minutes + " minutos, como en el simulacro. El tiempo en preguntas suma también el de los simulacros.",
            "Pace is the active time between a question appearing and your confirming it, in rounds. The reference is " + PACE + " s per question: " + C.exam.questions + " questions in " + C.exam.minutes + " minutes, as in the mock exam. Time on questions also includes the mock exams."))),
        el("section", { class: "panel" }, el("h3", {}, t("Cómo se mide", "How it is measured")),
          el("p", {}, t("Se cuenta el tiempo con la página a la vista y con actividad: a los 2 minutos sin tocar nada deja de contar. Se guarda solo en este navegador (localStorage): no viaja a otros dispositivos ni entra en la copia del progreso.",
            "Time counts while the page is visible and you are active: after 2 minutes without touching anything it stops. It is stored in this browser only (localStorage): it does not travel to other devices and is not part of the progress backup.")),
          rst));
    };
    timeView = draw; stop.push(() => { timeView = null; }); redraw = draw; draw(); return wrap;
  };

  // The field guide of a course that has data/guide.js. The one of Kafka is drawn by its casebook.
  if (window.GUIDE) V.guia = () => {
    const G = window.GUIDE, link = s => el("a", { href: s[1], target: "_blank", rel: "noopener" }, t(...s[0])), tile = (v, l) => el("div", { class: "tile" }, el("b", {}, v), el("small", {}, l));
    const facts = [[["Código", "Code"], [C.exam.code, C.exam.code]], ...G.facts];
    return el("div", {},
      el("section", { class: "hero" }, el("h1", {}, C.name), el("p", {}, t(...G.intro)),
        el("div", { class: "tiles" }, tile(C.exam.questions, t("preguntas", "questions")), tile(C.exam.minutes, t("minutos", "minutes")), tile(C.exam.score, t("puntaje escalado para aprobar", "scaled score to pass")), tile(SECS.length, t("secciones", "sections")))),
      C.open ? null : el("section", { class: "panel soonbox" }, el("h2", {}, t("Curso en preparación", "Course in preparation")), el("p", {}, t(...G.coming))),
      el("section", { class: "panel" }, el("h2", {}, t("El examen", "The exam")),
        el("dl", { class: "gfacts" }, facts.map(f => el("div", {}, el("dt", {}, t(...f[0])), el("dd", {}, t(...f[1]))))),
        el("p", { class: "gap" }, el("b", {}, t("Lo que no se publica: ", "What is not published: ")), t(...G.silent)),
        el("p", { class: "fine" }, t("Los datos del examen y sus objetivos salen de estas dos fuentes oficiales [PROVEN, leídas el " + G.read + "]:", "The exam facts and its objectives come from these two official sources [PROVEN, read on " + G.read + "]:")),
        el("p", { class: "refs" }, G.sources.map(link))),
      SECS.map((s, i) => el("section", { class: "panel" }, el("h2", {}, (i + 1) + ". " + sname(s), window.LANG === "es" && s.n !== s.en ? el("small", { class: "gname", lang: "en" }, s.en) : null),
        el("div", { class: "gcols" }, G.sections[s.id].map(g => el("div", {}, el("h3", {}, el("span", { class: "gnum" }, g[0]), t(...g[1])),
          g[2].length ? el("ul", { class: "glist" }, g[2].map(o => el("li", {}, el("span", { class: "gnum" }, o[0]), el("span", {}, t(...o[1]))))) : null))))));
  };

  function go(name) { if (location.hash !== "#" + name) location.hash = name; else route(); }
  // The part of the course that a view belongs to, and its mark in the navigation.
  const partOf = view => ({ caso: "casos", guardia: "casos" })[view] || view;
  let part = "";
  const tab = () => document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + part));
  function route() {
    stop.forEach(f => f()); stop = []; cur = null; redraw = route;
    // "#caso-log" is the view caso with the argument log. View names carry no hyphen.
    const raw = (location.hash || "#" + C.parts[0]).slice(1), cut = raw.indexOf("-"); let name = raw, arg = "";
    if (!V[name] && cut > 0) { name = raw.slice(0, cut); arg = raw.slice(cut + 1); }
    if (!V[name] || !has(partOf(name))) { name = C.parts[0]; arg = ""; }
    part = partOf(name);
    actNow = ({ modelos: "modelos", fichas: "fichas", libro: "libro", casos: "casos", caso: "casos", guardia: "casos", labs: "labs", guia: "guia" })[name] || "otros"; secNow = "";
    tab();
    $("#view").replaceChildren(V[name](arg)); header(); window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("keydown", e => {
    if (!cur || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
    if (e.key >= "1" && e.key <= "9") { cur.w.press(+e.key); e.preventDefault(); }
    else if (e.key === "Enter" && e.target.tagName !== "BUTTON") { cur.act(); e.preventDefault(); }
  });
  if (window.CASEBOOK) window.CASEBOOK({ V, st: () => S, save, go, sh, toast, sname, SEC, train, pru, pc, day, explained, addXp: n => { S.xp += n; touch(); }, setSec: x => { secNow = x || ""; }, redrawWith: f => { redraw = f; } });
  T = readTime() || tz();
  ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"].forEach(ev => window.addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveTime(); else { lastTick = lastInput = Date.now(); } });
  window.addEventListener("pagehide", saveTime);
  setInterval(timeTick, 1000);
  loadLocal(); chrome(); route();
  window.langSwitch(() => { chrome(); (redraw || route)(); header(); });
})();
