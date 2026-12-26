// The main page: one card for each course, with its topic drawn from the progress saved in this browser. It only reads that progress.
(() => {
  "use strict";
  const el = window.el, t = window.t, COURSES = window.COURSES;

  // The site had one course, at this address. A link to one of its routes goes on to the same view of that course.
  const OLD = { course: "kafka", routes: ["inicio", "casos", "caso", "guardia", "entrenar", "simulacro", "repaso", "modelos", "fichas", "labs", "guia", "libro", "tiempo"] };
  const moved = () => {
    if (!OLD.routes.includes(location.hash.slice(1).split("-")[0])) return false;
    location.replace(OLD.course + "/index.html" + location.hash); return true;
  };

  function saved(c) {
    for (const k of [c.keys.state, c.keys.old]) {
      try { const o = k && JSON.parse(localStorage.getItem(k)); if (o && o.v === 1) return o; } catch (e) { /* no storage, or a text that is not a state */ }
    }
    return { q: {} };
  }
  // The board of a course: one row for each section, one cell for each question. The id of a question is its section and its number.
  function board(c, S) {
    const per = c.counts.bySection;
    return el("div", { class: "hboard" }, c.sections.map(s => el("div", { class: "hrow" }, el("span", {}, t(s.n, s.en)),
      per ? el("span", { class: "hcells", "aria-hidden": "true" }, Array.from({ length: per[s.id] }, (_, i) => el("i", { class: "b" + (((S.q || {})[s.id + (i + 1)] || {}).b || 0) })))
        : el("span", { class: "hempty", "aria-hidden": "true" }))));
  }
  function card(c) {
    const S = saved(c), n = c.counts.questions || 0, done = Object.values(S.q || {}).filter(q => q.b >= 3).length, lag = Math.max(0, n - done), started = Object.keys(S.q || {}).length > 0;
    const parts = [[c.counts.cases, "casos", "cases"], [c.counts.flashcards, "fichas", "flashcards"], [c.counts.forms, "formas de examen", "exam forms"], [c.counts.exercises, "ejercicios de lab", "lab exercises"], [c.counts.objectives, "objetivos del examen", "exam objectives"]].filter(x => x[0] && (c.open || x[2] === "exam objectives"));
    return el("article", { class: "panel hcard", id: "course-" + c.id },
      el("div", { class: "hhead" }, el("div", {}, el("h2", {}, c.name), el("p", { class: "note", lang: "en" }, c.exam.name)), el("span", { class: "tag" }, c.exam.code)),
      el("p", {}, t(...c.about)),
      el("div", { class: "hlag" },
        c.open ? [el("b", { class: lag ? "" : "zero" }, lag), el("span", {}, t("de lag, sobre " + n + " preguntas", "of lag, out of " + n + " questions"))]
          : [el("b", { class: "soon" }, t("En preparación", "In preparation")), el("span", {}, t("la guía de campo ya está", "the field guide is ready"))]),
      board(c, S),
      el("p", { class: "fine" }, [t(c.exam.questions + " preguntas en " + c.exam.minutes + " minutos", c.exam.questions + " questions in " + c.exam.minutes + " minutes"), ...parts.map(p => p[0] + " " + t(p[1], p[2]))].join(" · ")),
      el("div", { class: "row" }, el("a", { class: "btn" + (c.open ? "" : " ghost"), href: c.id + "/index.html" },
        !c.open ? t("Abrir la guía de " + c.name, "Open the " + c.name + " guide") : started ? t("Seguir con " + c.name, "Continue with " + c.name) : t("Empezar con " + c.name, "Start with " + c.name))));
  }
  function draw() {
    document.querySelector("#sub").textContent = t("preparación de exámenes de certificación", "certification exam preparation");
    document.querySelector("#foot").textContent = t("Material propio de estudio, escrito desde la documentación oficial. No reproduce preguntas de ningún examen. El progreso queda en este navegador.",
      "Own study material, written from the official documentation. It reproduces no question of any exam. Progress stays in this browser.");
    const key = (b, es, en) => el("span", {}, el("i", { class: b }), t(es, en));
    document.querySelector("#view").replaceChildren(el("div", {},
      el("section", { class: "hero home" }, el("h1", {}, t("Elegí tu examen y llevá el lag a cero", "Choose your exam and take the lag to zero")),
        el("p", {}, t("Cada examen es un tópico, cada sección una partición y cada pregunta un registro. El lag es lo que te falta dominar.", "Each exam is a topic, each section a partition and each question a record. The lag is what you have left to master."))),
      el("section", { class: "hcards", "aria-label": t("Cursos", "Courses") }, COURSES.map(card)),
      el("p", { class: "hkey fine" }, key("b0", "Sin ver", "Not seen"), key("b1", "Fallada", "Missed"), key("b2", "Acertada una vez", "Right once"), key("b3", "Dominada", "Mastered"))));
  }

  if (moved()) return;
  window.addEventListener("hashchange", moved);
  // A course left with the back button shows the progress made in it.
  window.addEventListener("pageshow", e => { if (e.persisted) draw(); });
  window.langSwitch(draw);
  draw();
})();
