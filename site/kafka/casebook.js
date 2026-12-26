// The Prumathe casebook (Kafka Developer Certification, © 2026 Andrés Landa, MIT license) inside Lag Zero:
// cases, on-call incidents, laboratory bench, field guide and the two fixed exam forms.
// It loads before engine/app.js. It leaves the forms in window.FORMS and registers its views when app.js calls window.CASEBOOK(api).
(() => {
  "use strict";
  const C = window.CCDAK_COURSE, ES = window.CASE_ES, el = window.el, t = window.t;
  if (!C || !ES) return;
  const L = C.lessons, DOM = ["F", "A", "S", "C", "T", "O"]; // order of C.domains, with the section identifiers of Lag Zero
  const bySlug = Object.fromEntries(L.map(l => [l.slug, l]));
  const es = l => t(ES.cases[l.slug], l);
  window.casesOf = sid => L.filter(l => DOM[l.domain] === sid).map(l => l.slug);
  window.caseTitle = slug => bySlug[slug] ? es(bySlug[slug]).title : slug;
  // The case of each lesson of Prumathe: its foundation lesson, and the ones that go on with the same subject.
  window.CASE_BY_P = Object.assign(Object.fromEntries(L.filter(l => l.foundation).map(l => [l.foundation, l.slug])), { "producer-java": "producer", "errors-retries": "producer", "consumer-loop": "groups", "connect-deploy": "connect", "streams-state": "streams", "streams-internals": "streams", testing: "tests" });

  // Forms A and B: from the row "case | question | four options | explanation" to the format of the question bank.
  // Single choice: the first option is the right one. TWO: the first two. MATCH and ORDER: the four entries go in the order of the key.
  function form(raw, esx, id) {
    return raw.trim().split("\n").map((line, i) => {
      const f = line.split("|"), p = f[1], l = bySlug[f[0]];
      const q = { id: "F" + id + (i + 1), s: DOM[l.domain], c: f[0], p: window.PRU_AT.forms[id][i], q: p, o: f.slice(2, 6), e: esx[i], x: f[6], v: window.FORM_ANIM[id][i] };
      if (p.startsWith("MATCH ")) { q.t = "x"; q.q = "Match " + p.slice(6); q.lab = p.slice(p.lastIndexOf(":") + 1).replace(/\.$/, "").split("/").map(s => s.trim()); }
      else if (p.startsWith("ORDER ")) { q.t = "o"; q.q = "Order " + p.slice(6); }
      else if (/\bTWO\b/.test(p)) { q.t = "m"; q.a = [0, 1]; }
      else { q.t = "s"; q.a = [0]; }
      return q;
    });
  }
  window.FORMS = { A: form(window.EXAM_A, ES.examA, "A"), B: form(window.EXAM_B, ES.examB, "B") };

  const MODEL = { keys: "claves", replicas: "acks", groups: "grupo", commits: "frontera", transactions: "entrega", schemas: "schemas", windows: "ventanas", cdc: "connect", metrics: "lag" };
  const ROUTE = [
    ["Modelá el log.", "Model the log.", "Casos 1 a 4. Dibujá adónde va una butaca, quién es dueño de su orden y cuándo puede desaparecer su historia.", "Work through cases 1 to 4. Draw where a seat goes, who owns its order and when its history can disappear."],
    ["Construí el cliente.", "Build the client.", "Casos 5 a 10. Corré las pruebas del recibo transaccional y de Avro. Explicá de memoria la frontera de caída.", "Cases 5 to 10. Run the transactional receipt and Avro tests. Explain the crash boundary from memory."],
    ["Mové y procesá datos.", "Move and process data.", "Casos 11 a 14. Antes de correr los labs, predecí una cuenta, una actualización tardía y un reembolso duplicado.", "Cases 11 to 14. Predict one count, one late update and one duplicated refund before running the relevant labs."],
    ["Probalo y operalo.", "Prove and operate it.", "Casos 15 a 17. Diagnosticá los tres síntomas de la noche de estreno antes de abrir la resolución.", "Cases 15 to 17. Diagnose the three opening-night symptoms before opening the debrief."]];

  window.CASEBOOK = api => {
    const { V, st, save, go, sh, toast, sname, SEC, train, pru, pc, day, explained } = api;
    const S = () => { const s = st(); s.cs = s.cs || {}; s.inv = s.inv || {}; return s; };
    const isClosed = l => !!(S().cs[l.slug] || {}).d;
    const ext = (url, txt) => el("a", { href: url, target: "_blank", rel: "noopener" }, txt);
    const srcs = keys => el("p", { class: "refs" }, keys.map(k => ext(C.sources[k][1], C.sources[k][0])));
    const panel = (...k) => el("section", { class: "panel" }, ...k);
    const details = (cls, sum, ...k) => el("details", { class: cls }, el("summary", {}, sum), ...k);
    // An animation that is drawn the first time its line is opened, whole.
    const moving = (sum, id) => el("details", { class: "what", ontoggle: e => { const d = e.currentTarget; if (d.open && !d.querySelector(".anim")) d.append(window.animPlayer(id, { full: true }).node); } }, el("summary", {}, sum));

    // Quick check: three options, shuffled, and feedback at once. The question stays in English, the explanation follows the language.
    const quick = (items, esx, at) => el("div", {}, items.map((q, i) => {
      const fb = el("p", { class: "fine", "aria-live": "polite" }), opts = el("div", { class: "opts" });
      sh(q.options.map((o, k) => [o, k])).forEach(([o, k], n) => opts.append(el("button", { class: "opt", "data-k": k, onclick: e => {
        [...opts.children].forEach(b => { b.disabled = true; if (b.dataset.k === String(q.correct)) b.classList.add("right"); });
        if (k !== q.correct) e.currentTarget.classList.add("wrong");
        fb.textContent = (k === q.correct ? t("Correcto. ", "Correct. ") : t("No. ", "No. ")) + t(esx[i], q.explanation);
        fb.after(el("p", { class: "refs" }, explained(at[i])));
      } }, el("span", { class: "key" }, String.fromCharCode(97 + n)), el("span", { class: "otxt" }, o))));
      return el("div", { class: "qk" }, el("p", { class: "qq" }, q.question), opts, fb);
    }));
    const kitBlock = (k, link) => { const kit = window.WORKBOOK.kits[k], e = t(ES.kits[k], [kit[0], kit[2]]);
      return el("div", { class: "what" }, el("b", {}, e[0]), el("p", {}, el("b", {}, t("Predecí antes de correr. ", "Predict before running. ")), e[1]), el("pre", { class: "trace" }, kit[1]),
        link ? el("button", { class: "btn ghost sm", onclick: () => go("labs") }, t("Preparación y archivos del kit", "Setup and kit files")) : null); };
    const noteBlock = n => { const e = t(ES.notes[n[0]], [n[1], n[2], n[4]]); return el("div", {}, el("h3", {}, e[0]), el("p", {}, e[1]), el("pre", { class: "trace" }, n[3]), el("p", {}, e[2])); };
    const caseCard = l => { const e = es(l), d = isClosed(l); return el("button", { class: "ccard" + (d ? " done" : ""), onclick: () => go("caso-" + l.slug) },
      el("span", { class: "cnum" }, L.indexOf(l) + 1), el("span", { class: "cbody" }, el("b", {}, e.title), el("small", {}, e.hook)), el("span", { class: "cstate" }, d ? t("cerrado", "closed") : t("abierto", "open"))); };

    V.casos = () => {
      const n = L.filter(isClosed).length, nx = L.find(l => !isClosed(l)) || L[0], solved = Object.keys(S().inv).length;
      return el("div", {},
        el("section", { class: "hero" }, el("h1", {}, t("El caso del teatro", "The theatre casebook")),
          el("p", {}, t("Un teatro. Dos entradas para la misma butaca. Seguí la venta desde la boletería hasta el banco y descubrí qué garantías sobreviven a la noche de estreno.", "One theatre. Two tickets for the same seat. Follow the sale from the box office to the bank and find out which guarantees survive opening night.")),
          el("pre", { class: "trace" }, t("Boletería → tickets → facturación → recibos\n                  ↘ archivo de auditoría", "Box office → tickets → billing → receipts\n                  ↘ audit archive")),
          el("div", { class: "bar" }, el("i", { style: "width:" + (100 * n / L.length) + "%" })),
          el("div", { class: "row" }, el("button", { class: "btn", onclick: () => go("caso-" + nx.slug) }, n ? t("Seguir con el caso ", "Continue with case ") + (L.indexOf(nx) + 1) : t("Abrir el primer caso", "Open the first case")),
            el("span", { class: "fine" }, n + t(" de ", " of ") + L.length + t(" casos cerrados", " cases closed")))),
        panel(el("h2", {}, t("Estudiá en cuatro sentadas", "Study in four sittings")), el("ol", { class: "route" }, ROUTE.map(r => el("li", {}, el("b", {}, t(r[0], r[1]) + " "), t(r[2], r[3])))),
          el("p", { class: "fine" }, t("Después rendí la Forma A de una sentada y reproducí en el lab tus decisiones más flojas. Otro día rendí la Forma B sin apuntes.", "Then take Form A in one sitting and reproduce your weakest decisions in the lab. On another day take Form B without notes."))),
        C.domains.map((d, di) => panel(el("h2", {}, sname(SEC[DOM[di]]) + " · " + pc(d[1])), L.filter(l => l.domain === di).map(caseCard))),
        panel(el("h2", {}, t("Guardia de estreno", "Opening night on call")), el("p", {}, t("Tres síntomas, tres rastros de evidencia y una decisión de recuperación por cada uno.", "Three symptoms, three evidence trails and one recovery decision for each.")),
          el("div", { class: "row" }, el("button", { class: "btn", onclick: () => go("guardia") }, t("Atender los incidentes", "Take the incidents")), el("span", { class: "fine" }, solved + t(" de 3 resueltos", " of 3 solved")))));
    };

    V.caso = slug => {
      const l = bySlug[slug]; if (!l) return V.casos();
      const wrap = el("div", {}), sid = DOM[l.domain], idx = L.indexOf(l), next = L[idx + 1];
      api.setSec(sid);
      const draw = () => {
        const e = es(l), lab = window.LABS.find(x => x.id === MODEL[slug]), kit = window.WORKBOOK.activities[slug], note = window.FIELD_NOTES.find(n => n[0] === slug);
        const quiz = l.foundation ? [window.RECALL.quiz[l.foundation], ES.recall[l.foundation]] : [window.WORKBOOK.extraQuiz, ES.extraQuiz];
        const box = el("div", { class: "lab" }); if (lab) lab.render(box);
        // Everything goes inside a single el(): el() drops nulls and flattens lists, and the native replaceChildren does not.
        wrap.replaceChildren(el("div", {},
          panel(el("span", { class: "tag" }, sname(SEC[sid])), el("p", { class: "fine" }, t("Caso ", "Case ") + (idx + 1) + t(" de ", " of ") + L.length), el("h2", {}, e.title), el("p", { class: "hook" }, e.hook)),
          panel(e.scenes.map(s => [el("h3", {}, s[0]), el("p", {}, s[1])])),
          panel(el("h3", {}, t("Leé la evidencia", "Read the evidence")), el("pre", { class: "trace" }, l.trace),
            el("h3", {}, t("Cambiá una condición", "Change one condition")), el("p", { class: "fine" }, t("Antes de abrir cada una, decí qué va a pasar.", "Before opening each one, say what will happen.")),
            e.choices.map(c => details("what", c[0], el("p", {}, c[1])))),
          lab ? panel(el("span", { class: "tag" }, t("Modelo", "Model")), el("h3", {}, lab.title()), el("p", { class: "reto" }, lab.reto()), box, el("p", { class: "refs" }, explained(window.PRU_AT.models[lab.id]))) : null,
          kit ? panel(el("span", { class: "tag" }, t("Laboratorio local", "Local laboratory")), el("h3", {}, t("Probá el mecanismo", "Test the mechanism")), kitBlock(kit, true)) : null,
          note ? panel(el("span", { class: "tag" }, t("Nota de campo", "Field note")), noteBlock(note)) : null,
          panel(el("h3", {}, t("Desafío", "Challenge")), el("p", { class: "reto" }, e.challenge), details("what", t("Ver la decisión resuelta", "Read the worked decision"), el("p", {}, e.finding), el("p", { class: "refs" }, explained(window.PRU_AT.cases[slug]))),
            window.CASE_ANIM[slug].map((id, i) => moving(t("Verlo en movimiento, ", "See it move, ") + (i + 1) + t(" de ", " of ") + window.CASE_ANIM[slug].length, id))),
          quiz[0] ? panel(el("h3", {}, t("Comprobá tu razonamiento", "Check your reasoning")), quick(quiz[0], quiz[1], l.foundation ? window.PRU_AT.recall[l.foundation].map(n => l.foundation + "/" + n) : window.PRU_AT.extra)) : null,
          panel(el("h3", {}, t("Referencias primarias", "Primary references")), srcs(l.refs),
            l.foundation ? el("p", { class: "refs" }, ext(pru(l.foundation), t("Lección de base en Prumathe: ", "Foundation lesson on Prumathe: ") + t(window.PRU_LESSONS[l.foundation][0][0], window.PRU_LESSONS[l.foundation][0][1]))) : null),
          el("div", { class: "row" },
            el("button", { class: "btn", onclick: () => { const s = S(), first = !s.cs[slug]; if (isClosed(l)) delete s.cs[slug].d; else { s.cs[slug] = Object.assign(s.cs[slug] || {}, { d: day() }); if (first) { api.addXp(40); toast(t("Caso cerrado: +40 XP", "Case closed: +40 XP")); } } save(); draw(); } },
              isClosed(l) ? t("Reabrir el caso", "Reopen the case") : t("Marcar caso cerrado", "Mark case closed")),
            el("button", { class: "btn ghost", onclick: () => train(sid) }, t("Entrenar: ", "Train: ") + sname(SEC[sid])),
            next ? el("button", { class: "btn ghost", onclick: () => go("caso-" + next.slug) }, t("Caso siguiente", "Next case")) : el("button", { class: "btn ghost", onclick: () => go("guardia") }, t("Ir a la guardia", "Go on call")),
            el("button", { class: "btn ghost", onclick: () => go("casos") }, t("Todos los casos", "All cases")))));
      };
      api.redrawWith(draw); draw(); return wrap;
    };

    V.guardia = () => {
      const wrap = el("div", {}), pickd = {};
      const draw = () => {
        const s = S(), all = window.INVESTIGATION.every((_, i) => s.inv[i]);
        wrap.replaceChildren(el("div", {},
          panel(el("h2", {}, t("Guardia de estreno", "Opening night on call")), el("p", {}, t("Abrí la evidencia que necesites y después elegí una acción de recuperación.", "Open the evidence you need, then choose a recovery action."))),
          window.INVESTIGATION.map((inv, i) => { const e = t(ES.inv[i], inv), k = pickd[i];
            return panel(el("span", { class: "tag" }, t("Incidente ", "Incident ") + (i + 1) + (s.inv[i] ? t(" · resuelto", " · solved") : "")), el("h3", {}, e.symptom),
              e.evidence.map(ev => details("what", ev[0], el("p", {}, ev[1]))),
              el("div", { class: "opts" }, e.decisions.map((d, j) => el("button", { class: "opt" + (k === j ? (j === inv.answer ? " right" : " wrong") : ""), onclick: () => { pickd[i] = j; if (j === inv.answer && !s.inv[i]) { s.inv[i] = day(); api.addXp(50); save(); } draw(); } },
                el("span", { class: "key" }, String.fromCharCode(97 + j)), el("span", { class: "otxt" }, d[0])))),
              k != null ? el("div", { class: "verdict " + (k === inv.answer ? "ok" : "bad"), "aria-live": "polite" }, el("b", {}, k === inv.answer ? t("Esa es la recuperación.", "That is the recovery.") : t("Todavía no.", "Not yet.")), el("span", {}, e.decisions[k][1]), el("p", { class: "refs" }, explained(window.PRU_AT.incidents[i]))) : null); }),
          all ? el("div", { class: "verdict ok" }, el("b", {}, t("Incidente resuelto", "Incident resolved")), el("span", {}, t("Se concilió un ID de evento, se recuperó un reembolso que no se podía decodificar y se verificó con una venta nueva el total restaurado de una sala.", "One event ID was reconciled, one undecodable refund was recovered, and a restored venue total was verified with a new sale."))) : null,
          el("div", { class: "row" }, el("button", { class: "btn ghost", onclick: () => go("casos") }, t("Todos los casos", "All cases")), el("button", { class: "btn ghost", onclick: () => go("simulacro") }, t("Ir a la sala de examen", "Enter the exam room")))));
      };
      api.redrawWith(draw); draw(); return wrap;
    };

    V.labs = () => el("div", {},
      panel(el("h2", {}, t("Banco de laboratorio", "The laboratory bench")),
        el("p", {}, t("Corré el mismo mecanismo en un sistema de boletería chico y aislado. Cada ejercicio dice qué evidencia tenés que ver.", "Run the same mechanism on a small, isolated ticketing system. Each exercise lists the evidence you should see.")),
        el("div", { class: "row" }, el("a", { class: "btn", href: "downloads/ccdak-labs.zip", download: "" }, t("Descargar el kit de laboratorio", "Download the lab kit")),
          el("span", { class: "fine" }, t("Sus " + window.LAB_FILES.length + " archivos también están más abajo, para leerlos.", "Its " + window.LAB_FILES.length + " files are also further down, to read."))),
        el("h3", {}, t("Prepará el banco", "Prepare your bench")),
        el("p", {}, t("Abrí una terminal en la carpeta labs del kit. Usá Docker con Compose v2 y contenedores Linux para los ejercicios con broker. La primera corrida baja la imagen de Apache Kafka 4.1.2. El ejercicio de réplicas necesita además Node.js 20 o posterior. Los ejercicios de Java necesitan JDK 17 o posterior y Maven 3.9. La primera corrida baja de internet las dependencias de Maven.",
          "Extract the ZIP and open a terminal in its labs folder. Use Docker with Compose v2 and Linux containers for the broker drills. The first run downloads the Apache Kafka 4.1.2 image. The replica drill also needs Node.js 20 or later. Java exercises need JDK 17 or later and Maven 3.9. Internet access supplies Maven dependencies on the first run.")),
        el("pre", { class: "trace" }, "docker compose up -d --wait broker"),
        el("p", {}, t("El broker escucha en el puerto 18119 de loopback. El follower opcional usa el 18120. Los ejercicios de grupo, tópico y connector usan tópicos únicos. El ejercicio de réplicas interrumpe por un rato a su propio follower: corrélo solo.",
          "The broker listens on loopback port 18119. The optional follower uses 18120. The group, topic and connector experiments use unique topics. The replica exercise temporarily interrupts its own follower; run that exercise on its own.")),
        el("p", {}, t("Los ejercicios de Streams, Avro y conciliación corren con el broker apagado. La prueba de transacciones en Java necesita el broker andando. Cada ejercicio de shell que sale bien imprime PASS. Maven informa las aserciones bajo Tests run.",
          "The Streams, Avro and reconciliation exercises can run with the broker stopped. The Java transaction test needs the broker running. Each successful shell drill prints PASS. Maven reports the assertions under Tests run."))),
      panel(el("h3", {}, t("Los ejercicios", "The exercises")), Object.keys(window.WORKBOOK.kits).map(k => kitBlock(k, false)),
        el("h3", {}, t("Cerrá el laboratorio", "Close the lab")), el("p", {}, t("Para sacar los contenedores y la red de práctica después de estudiar:", "To remove the dedicated practice containers and network after studying, run:")),
        el("pre", { class: "trace" }, "docker compose --profile replica --profile security down")),
      panel(el("h3", {}, t("Archivos del kit", "Kit files")), window.LAB_FILES.map(f => details("what filebox", f[0], el("pre", { class: "trace" }, f[1]),
        el("button", { class: "btn ghost sm", onclick: () => { try { navigator.clipboard.writeText(f[1]).then(() => toast(t("Copiado", "Copied")), () => toast(t("No se pudo copiar: seleccioná el texto", "Could not copy: select the text"))); } catch (err) { toast(t("No se pudo copiar: seleccioná el texto", "Could not copy: select the text")); } } }, t("Copiar el archivo", "Copy the file"))))));

    V.guia = () => el("div", {},
      panel(el("h2", {}, t("Guía de campo del examen", "Exam field guide")),
        el("h3", {}, t("Qué cubre el examen", "What the exam covers")),
        el("p", {}, t("Usá un resultado observable para cada objetivo. Las seis secciones y sus pesos salen del temario de desarrollador de Confluent.", "Use one observable result for every objective. These six domains and their printed weights come from Confluent's developer outline.")),
        el("ul", {}, C.domains.map((d, i) => el("li", {}, sname(SEC[DOM[i]]) + ": " + pc(d[1])))), srcs(["outline", "faq"]),
        el("h3", {}, t("Lista de objetivos", "Objective checklist")),
        el("ul", {}, window.WORKBOOK.objectives.map((o, i) => el("li", {}, t(ES.objectives[i], o[0]) + " · ", o.slice(1).map((sl, j) => [j ? " / " : "", el("a", { href: "#caso-" + sl }, window.caseTitle(sl))])))),
        el("h3", {}, t("Mantené claro el límite del examen", "Keep the exam boundary clear")),
        el("p", {}, t("El temario pone el acento en el despliegue de aplicaciones, la seguridad del cliente y el comportamiento genérico de Connect. Deja afuera la administración y el aprovisionamiento del cluster, los connectors y extensiones específicos, las redes y componentes de Confluent como ksqlDB, RBAC y CFK. El connector de archivos del lab muestra la mecánica de un source. La base del lab y de los casos es Kafka 4.1.2; las preguntas de Entrenar y las fichas se verificaron contra la documentación de Kafka 4.3.1. El temario de Confluent no ata el examen a una versión.",
          "The outline emphasizes application deployment, client security and generic Connect behavior. It excludes cluster administration and provisioning, specific connectors and extensions, networking, and Confluent components such as ksqlDB, RBAC and CFK. The lab's file connector demonstrates source mechanics. Kafka 4.1.2 is the baseline of the lab and the cases; the Train questions and the flashcards were checked against the Kafka 4.3.1 documentation. Confluent's outline does not pin the exam to a release.")),
        details("what", t("Lectura opcional: ksqlDB y RBAC", "Optional reading: ksqlDB and RBAC"),
          el("p", {}, t("Un stream de ksqlDB representa una secuencia de eventos. Una tabla representa estado que cambia por clave. Una consulta push produce cambios continuos, muchas veces con EMIT CHANGES. Una consulta pull pide el estado materializado actual. Para un tablero de butacas, usá push mientras alguien mira y pull cuando un empleado abre el detalle de una butaca.",
            "A ksqlDB stream represents a sequence of events. A table represents changing state by key. A push query produces ongoing changes, often using EMIT CHANGES. A pull query asks for current materialized state. For a seat dashboard, push updates while a user watches; pull a current seat when a clerk opens its detail view.")),
          el("p", {}, t("En el RBAC de Confluent, un role binding le da a un principal un rol sobre un alcance. Para una aplicación, establecé primero su identidad y la confianza del transporte, y después las operaciones que necesita sobre sus tópicos y su grupo. Compará esos requisitos con los roles o las ACL de Kafka configurados en el entorno.",
            "In Confluent RBAC a role binding gives a principal a role on a scope. For an application, first establish its identity and transport trust, then the operations it needs on its topics and group. Compare those resource requirements with the roles or Kafka ACLs configured in the environment.")),
          srcs(["queries", "roles", "acl"]))),
      panel(el("h2", {}, t("Notas de campo", "Field notes")), window.FIELD_NOTES.map(n => [noteBlock(n), el("p", { class: "refs" }, el("a", { href: "#caso-" + n[0] }, t("Caso: ", "Case: ") + window.caseTitle(n[0])))])),
      panel(el("h2", {}, t("Usá tus cursos de Udemy", "Use your Udemy collection")), window.WORKBOOK.udemy.map((u, i) => { const e = t(ES.udemy[i], [u[0], u[2]]); return [el("h3", {}, ext(u[1], e[0])), el("p", {}, e[1])]; })),
      panel(el("h2", {}, t("Vocabulario de Kafka", "Kafka vocabulary")), el("dl", { class: "gloss" }, window.RECALL.glossary.map((g, i) => { const e = t(ES.glossary[i], g); return [el("dt", {}, e[0] + (e[0] !== g[0] ? " (" + g[0] + ")" : "")), el("dd", {}, e[1], moving(t("Verlo en movimiento", "See it move"), window.GLOSS_ANIM[i]))]; }))),
      panel(el("h2", {}, t("Referencias primarias", "Primary references")), el("ul", {}, Object.values(C.sources).map(s => el("li", {}, ext(s[1], s[0])))),
        el("div", { class: "row" }, el("button", { class: "btn ghost", onclick: () => go("libro") }, t("El libro contra el examen", "The book versus the exam")))));
  };
})();
