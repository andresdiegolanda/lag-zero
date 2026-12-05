// Language, DOM helper and visual models. The models illustrate the mechanism. They are not real runs.
// Language: the one chosen before in this browser. If there is none, the one of the browser (Spanish if it starts with "es", English otherwise).
window.LANG = (() => {
  try { const s = localStorage.getItem("lagzero.lang"); if (s === "es" || s === "en") return s; } catch (e) { /* no storage */ }
  return String(navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
})();
// t(spanish, english) returns the text of the active language. It is called when drawing, never when loading, so that a change of language shows at once.
window.t = (es, en) => window.LANG === "en" ? en : es;
window.el = (t, a = {}, ...k) => {
  const e = document.createElement(t);
  for (const [x, v] of Object.entries(a)) {
    if (x === "class") e.className = v;
    else if (x.startsWith("on")) e.addEventListener(x.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(x, v === true ? "" : v);
  }
  for (const c of k.flat(3)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
};
(() => {
  const el = window.el, t = window.t;
  const pick = (label, opts, val, on) => {
    const s = el("select", { class: "sel", "aria-label": label, onchange: e => on(e.target.value) }, opts.map(o => el("option", { value: o[0], selected: String(o[0]) === String(val) }, o[1] ?? o[0])));
    return el("label", { class: "ctl" }, el("span", {}, label), s);
  };
  const out = (cls, title, text) => el("div", { class: "verdict " + cls }, el("b", {}, title), el("span", {}, text));
  const hash = (k, n) => { let h = 2166136261; for (const c of k) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % n; };
  const pre = () => t("Antes de tocar: ", "Before you touch anything: ");

  // title and reto are functions: they are evaluated when drawing, in the active language.
  const LABS = [];

  // 1. Keys and partitions
  LABS.push({ id: "claves", sec: "F", title: () => t("Claves y particiones", "Keys and partitions"),
    reto: () => pre() + t("si sumás una partición, ¿los registros de cliente-2 siguen yendo al mismo lugar?", "if you add a partition, do the records of customer-2 still go to the same place?"),
    render(box) {
      let n = 3, seq = 0, recs = [];
      // The hash is taken over a fixed identifier, so the key lands on the same partition in both languages.
      const keys = [1, 2, 3, 4, 5], id = k => "cliente-" + k, name = k => t("cliente-", "customer-") + k;
      const draw = () => {
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick(t("Particiones", "Partitions"), [1, 2, 3, 4, 5, 6, 7, 8].map(x => [x]), n, v => { n = +v; draw(); }),
            el("div", { class: "ctl" }, el("span", {}, t("Enviar un registro con clave", "Send a record with key")), el("div", { class: "chips" }, keys.map(k => el("button", { class: "chip", onclick: () => { recs.push({ k, s: ++seq }); draw(); } }, name(k))))),
            el("button", { class: "btn ghost", onclick: () => { recs = []; seq = 0; draw(); } }, t("Vaciar", "Clear"))),
          el("div", { class: "parts" }, Array.from({ length: n }, (_, p) => el("div", { class: "part" }, el("span", { class: "plabel" }, "P" + p),
            el("div", { class: "cells" }, recs.filter(r => hash(id(r.k), n) === p).map((r, i) => el("span", { class: "rec k" + (r.k - 1), title: "offset " + i }, "c" + r.k + "·" + r.s)))))),
          el("p", { class: "note" }, t("Cada clave cae siempre en la misma partición mientras no cambie la cantidad. Probá mandar varias veces la misma clave, cambiá las particiones y mirá cómo se reacomoda todo: en Kafka real lo ya escrito no se mueve, y por eso se rompe el orden por clave.",
            "Each key always lands on the same partition as long as the partition count does not change. Send the same key several times, change the number of partitions and watch everything rearrange: in real Kafka what is already written does not move, and that is why per-key order breaks.")),
          el("table", { class: "mini" }, el("tr", {}, el("th", {}, t("Clave", "Key")), el("th", {}, t("Con ", "With ") + n), el("th", {}, t("Con ", "With ") + (n + 1))),
            keys.map(k => { const a = hash(id(k), n), b = hash(id(k), n + 1); return el("tr", { class: a !== b ? "chg" : "" }, el("td", {}, name(k)), el("td", {}, "P" + a), el("td", {}, "P" + b + (a !== b ? t(" (cambia)", " (changes)") : ""))); })),
          el("p", { class: "fine" }, t("El hash de este modelo es ilustrativo; Kafka usa murmur2 sobre los bytes de la clave.", "The hash in this model is illustrative; Kafka uses murmur2 over the key bytes.")));
      };
      draw();
    } });

  // 2. acks, ISR and min.insync.replicas
  LABS.push({ id: "acks", sec: "F", title: () => t("acks, ISR y min.insync.replicas", "acks, ISR and min.insync.replicas"),
    reto: () => pre() + t("con 3 réplicas, mínimo 2 y acks=all, ¿cuántos brokers pueden caer sin frenar la escritura?", "with 3 replicas, a minimum of 2 and acks=all, how many brokers can fail without stopping writes?"),
    render(box) {
      const up = [true, true, true]; let acks = "all", min = 2;
      const draw = () => {
        const isr = up.filter(Boolean).length, leader = up.indexOf(true), spare = isr - min;
        let v;
        if (leader < 0) v = out("bad", t("Partición sin líder", "Partition without a leader"), t("No se puede leer ni escribir hasta que vuelva una réplica en sincronía.", "It cannot be read or written until an in-sync replica comes back."));
        else if (acks === "all" && isr < min) v = out("bad", "NotEnoughReplicasException", t("El ISR tiene " + isr + " y el mínimo es " + min + ". Escribir con acks=all falla; leer todavía se puede.", "The ISR has " + isr + " and the minimum is " + min + ". Writing with acks=all fails; reading still works."));
        else if (acks === "all") v = out("ok", t("Escritura confirmada por " + isr + " réplica" + (isr > 1 ? "s" : ""), "Write acknowledged by " + isr + " replica" + (isr > 1 ? "s" : "")),
          spare > 1 ? t("Todavía pueden caer " + spare + " brokers más sin frenar la escritura.", spare + " more brokers can still fail without stopping writes.")
            : spare === 1 ? t("Todavía puede caer 1 broker más sin frenar la escritura.", "1 more broker can still fail without stopping writes.")
            : t("Estás en el límite: si cae uno más, la escritura se frena.", "You are at the limit: if one more fails, writes stop."));
        else if (acks === "1") v = out("warn", t("Confirmado solo por el líder", "Acknowledged by the leader only"), t("Si el broker " + leader + " cae antes de que los seguidores copien el registro, se pierde aunque el productor recibió el visto bueno.", "If broker " + leader + " fails before the followers copy the record, it is lost even though the producer got the acknowledgement."));
        else v = out("warn", t("Sin confirmación", "No acknowledgement"), t("El productor no espera nada: no se entera si el registro llegó.", "The producer waits for nothing: it never learns whether the record arrived."));
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick("acks", [["0"], ["1"], ["all"]], acks, x => { acks = x; draw(); }),
            pick("min.insync.replicas", [[1], [2], [3]], min, x => { min = +x; draw(); })),
          el("div", { class: "brokers" }, up.map((u, i) => el("button", { class: "broker " + (u ? "up" : "down") + (i === leader ? " leader" : ""), onclick: () => { up[i] = !up[i]; draw(); }, "aria-pressed": String(!u) },
            el("b", {}, "Broker " + i), el("span", {}, !u ? t("caído", "down") : i === leader ? t("líder", "leader") : t("seguidor en el ISR", "follower in the ISR")),
            el("small", {}, u ? t("tocar para tirarlo", "tap to take it down") : t("tocar para levantarlo", "tap to bring it back"))))),
          v,
          el("p", { class: "note" }, t("Regla para recordar: factor de replicación 3, min.insync.replicas 2 y acks=all toleran la caída de un broker sin perder datos ni dejar de escribir.",
            "Rule to remember: replication factor 3, min.insync.replicas 2 and acks=all tolerate one broker failure without losing data or stopping writes.")));
      };
      draw();
    } });

  // 3. Consumer group
  LABS.push({ id: "grupo", sec: "A", title: () => t("Grupo de consumidores y rebalanceo", "Consumer group and rebalance"),
    reto: () => pre() + t("con 4 particiones y 6 consumidores en el grupo, ¿cuántos trabajan?", "with 4 partitions and 6 consumers in the group, how many of them do any work?"),
    render(box) {
      let P = 6, C = 3, dead = -1;
      const assign = (p, cs) => { const m = {}; cs.forEach(c => m[c] = []); for (let i = 0; i < p; i++) m[cs[i % cs.length]].push(i); return m; };
      const draw = () => {
        const cs = Array.from({ length: C }, (_, i) => i), base = assign(P, cs);
        let moved = null;
        if (dead >= 0 && C > 1) {
          const rest = cs.filter(c => c !== dead), sticky = {}; rest.forEach(c => sticky[c] = [...base[c]]);
          base[dead].forEach(p => { const to = rest.reduce((a, b) => sticky[a].length <= sticky[b].length ? a : b); sticky[to].push(p); });
          moved = { sticky, n: base[dead].length };
        }
        const view = moved ? moved.sticky : base, over = C - P;
        const coop = moved && (moved.n === 1 ? t("solo se mueve la partición del que cayó", "only the partition of the one that failed moves") : t("solo se mueven las " + moved.n + " del que cayó", "only the " + moved.n + " of the one that failed move"));
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick(t("Particiones", "Partitions"), [1, 2, 3, 4, 5, 6, 7, 8].map(x => [x]), P, v => { P = +v; dead = -1; draw(); }),
            pick(t("Consumidores", "Consumers"), [1, 2, 3, 4, 5, 6, 7, 8].map(x => [x]), C, v => { C = +v; dead = -1; draw(); }),
            el("button", { class: "btn ghost", disabled: C < 2, onclick: () => { dead = dead >= 0 ? -1 : 0; draw(); } }, dead >= 0 ? t("Revivir al consumidor 0", "Bring consumer 0 back") : t("Tirar al consumidor 0", "Take consumer 0 down"))),
          el("div", { class: "group" }, cs.map(c => el("div", { class: "cons" + (c === dead ? " down" : "") + (!(view[c] || []).length && c !== dead ? " idle" : "") },
            el("b", {}, t("Consumidor ", "Consumer ") + c), el("div", { class: "cells" }, (view[c] || []).map(p => el("span", { class: "rec" + (moved && !base[c].includes(p) ? " new" : "") }, "P" + p))),
            el("small", {}, c === dead ? t("caído", "down") : (view[c] || []).length ? "" : t("ocioso: no hay partición para él", "idle: there is no partition for it"))))),
          moved ? out("ok", t("Rebalanceo", "Rebalance"), t("Rebalanceo eager: los " + C + " consumidores sueltan sus " + P + " particiones y frenan. Cooperativo: " + coop + ", y el resto sigue leyendo.",
              "Eager rebalance: the " + C + " consumers give up their " + P + " partitions and stop. Cooperative: " + coop + ", and the rest keep reading."))
            : out(over > 0 ? "warn" : "ok",
              over > 0 ? t(over + " consumidor" + (over > 1 ? "es" : "") + " de más", over + " extra consumer" + (over > 1 ? "s" : "")) : t("Todas las particiones tienen dueño", "Every partition has an owner"),
              over > 0 ? t("Una partición tiene un solo dueño dentro del grupo. Los que sobran quedan de reserva.", "A partition has a single owner within the group. The extra ones stay as spares.")
                : t("El paralelismo máximo del grupo es la cantidad de particiones: " + P + ".", "The maximum parallelism of the group is the number of partitions: " + P + ".")),
          el("p", { class: "fine" }, t("El reparto de este modelo es circular, para que se vea simple; los asignadores reales (range, cooperative sticky) reparten con otras reglas.",
            "This model assigns round robin to keep it simple; the real assignors (range, cooperative sticky) follow other rules.")));
      };
      draw();
    } });

  // 4. Commit before or after
  LABS.push({ id: "entrega", sec: "A", title: () => t("Confirmar antes o después de procesar", "Commit before or after processing"),
    reto: () => pre() + t("si confirmás el offset antes de procesar y el consumidor se cae a mitad del lote, ¿se pierde o se repite?", "if you commit the offset before processing and the consumer crashes halfway through the batch, is data lost or repeated?"),
    render(box) {
      let mode = "despues", crash = 2;
      const draw = () => {
        const recs = [10, 11, 12], times = recs.map((_, i) => {
          if (crash === 3) return 1;
          if (mode === "antes") return i < crash ? 1 : 0;
          if (mode === "despues") return i < crash ? 2 : 1;
          return 1;
        });
        const v = crash === 3 ? out("ok", t("Sin caída", "No crash"), t("Cada registro se procesa una vez con cualquiera de las tres estrategias. La diferencia aparece cuando algo falla.", "Every record is processed once with any of the three strategies. The difference shows up when something fails."))
          : mode === "antes" ? out("bad", t("A lo sumo una vez", "At most once"), t("El offset 13 ya estaba confirmado: al volver se arranca de ahí y lo que faltaba procesar se pierde.", "Offset 13 was already committed: on restart the consumer resumes from there and whatever was left to process is lost."))
          : mode === "despues" ? out("warn", t("Al menos una vez", "At least once"), t("No se llegó a confirmar: al volver se relee desde el offset 10 y lo ya procesado se repite. El procesamiento tiene que tolerar duplicados.", "The commit never happened: on restart the consumer reads again from offset 10 and what was already processed is repeated. Processing has to tolerate duplicates."))
          : out("ok", t("Exactamente una vez, dentro de Kafka", "Exactly once, inside Kafka"), t("La transacción se aborta: las salidas a medio escribir no las ve un consumidor read_committed y los offsets no avanzan. Al volver se reprocesa y se confirma todo junto. Un efecto externo, como una llamada REST, sí se puede repetir.",
            "The transaction aborts: a read_committed consumer does not see the half-written outputs and the offsets do not advance. On restart everything is reprocessed and committed together. An external effect, such as a REST call, can still be repeated."));
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick(t("Estrategia", "Strategy"), [["antes", t("Confirmar antes de procesar", "Commit before processing")], ["despues", t("Confirmar después de procesar", "Commit after processing")], ["tx", t("Transacción: salidas y offsets juntos", "Transaction: outputs and offsets together")]], mode, x => { mode = x; draw(); }),
            pick(t("El consumidor se cae", "The consumer crashes"), [[0, t("antes de procesar nada", "before processing anything")], [1, t("después de procesar 1", "after processing 1")], [2, t("después de procesar 2", "after processing 2")], [3, t("no se cae", "it does not crash")]], crash, x => { crash = +x; draw(); })),
          el("div", { class: "timeline" }, recs.map((o, i) => el("div", { class: "trec t" + times[i] }, el("b", {}, "offset " + o), el("span", {}, times[i] === 0 ? t("perdido", "lost") : times[i] === 2 ? t("procesado 2 veces", "processed twice") : t("procesado 1 vez", "processed once"))))),
          v);
      };
      draw();
    } });

  // 5. Windows
  LABS.push({ id: "ventanas", sec: "S", title: () => t("Ventanas de Kafka Streams", "Kafka Streams windows"),
    reto: () => pre() + t("en una ventana saltarina de 20 segundos que avanza de a 10, ¿en cuántas ventanas cae un evento?", "with a 20 second hopping window that advances by 10, how many windows does an event fall into?"),
    render(box) {
      let type = "tumbling", size = 20, adv = 10, gap = 10;
      const ev = [3, 8, 14, 22, 27, 41, 44, 58], W = 640, X = s => 20 + s * (W - 40) / 60;
      const draw = () => {
        let wins = [];
        if (type === "tumbling") for (let s = 0; s < 60; s += size) wins.push([s, s + size]);
        else if (type === "hopping") for (let s = 0; s < 60; s += adv) wins.push([s, s + size]);
        else { let a = ev[0], b = ev[0]; for (const s of ev.slice(1)) { if (s - b <= gap) b = s; else { wins.push([a, b]); a = b = s; } } wins.push([a, b]); }
        wins = wins.map(w => ({ w, n: ev.filter(s => type === "session" ? s >= w[0] && s <= w[1] : s >= w[0] && s < w[1]).length })).filter(x => x.n > 0);
        const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), H = 70 + wins.length * 22;
        svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("class", "wsvg"); svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", t("Eventos y ventanas en una línea de tiempo de 60 segundos", "Events and windows on a 60 second timeline"));
        const add = (tag, a, txt) => { const n = document.createElementNS(ns, tag); for (const k in a) n.setAttribute(k, a[k]); if (txt != null) n.textContent = txt; svg.append(n); };
        add("line", { x1: 20, y1: 40, x2: W - 20, y2: 40, class: "axis" });
        for (let s = 0; s <= 60; s += 10) { add("line", { x1: X(s), y1: 36, x2: X(s), y2: 44, class: "axis" }); add("text", { x: X(s), y: 58, class: "tick" }, s + " s"); }
        ev.forEach(s => { add("circle", { cx: X(s), cy: 40, r: 6, class: "evt" }); add("text", { x: X(s), y: 26, class: "tick" }, s); });
        wins.forEach((x, i) => { const y = 68 + i * 22, x1 = X(x.w[0]), x2 = Math.max(X(Math.min(x.w[1], 60)), x1 + 14); add("rect", { x: x1, y, width: x2 - x1, height: 16, rx: 4, class: "win" });
          add("text", { x: x1 + 6, y: y + 12, class: "wtxt" }, "[" + x.w[0] + ", " + x.w[1] + (type === "session" ? "]" : ")") + "  " + x.n + t(" evento", " event") + (x.n > 1 ? "s" : "")); });
        const per = Math.ceil(size / adv);
        const text = type === "tumbling" ? t("De volteo: tamaño fijo, sin solaparse. Cada evento cae en una sola ventana.", "Tumbling: fixed size, no overlap. Each event falls into exactly one window.")
          : type === "hopping" ? t("Saltarina: tamaño fijo y avance menor. Con tamaño " + size + " y avance " + adv + ", cada evento cae en " + per + " ventana" + (per > 1 ? "s" : "") + ".",
            "Hopping: fixed size and a smaller advance. With size " + size + " and advance " + adv + ", each event falls into " + per + " window" + (per > 1 ? "s" : "") + ".")
          : t("De sesión: no tiene tamaño fijo. Se cierra cuando pasan más de " + gap + " segundos sin eventos de esa clave.", "Session: no fixed size. It closes when more than " + gap + " seconds go by without events for that key.");
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick(t("Tipo", "Type"), [["tumbling", t("De volteo (tumbling)", "Tumbling")], ["hopping", t("Saltarina (hopping)", "Hopping")], ["session", t("De sesión (session)", "Session")]], type, x => { type = x; draw(); }),
            type !== "session" && pick(t("Tamaño", "Size"), [[10, "10 s"], [20, "20 s"], [30, "30 s"]], size, x => { size = +x; draw(); }),
            type === "hopping" && pick(t("Avance", "Advance"), [[5, "5 s"], [10, "10 s"]], adv, x => { adv = +x; draw(); }),
            type === "session" && pick(t("Hueco de inactividad", "Inactivity gap"), [[5, "5 s"], [10, "10 s"], [15, "15 s"]], gap, x => { gap = +x; draw(); })),
          el("div", { class: "scroll" }, svg), out("ok", wins.length + t(" ventana", " window") + (wins.length > 1 ? "s" : "") + t(" con datos", " with data"), text),
          el("p", { class: "note" }, t("La gracia decide hasta cuándo se acepta un evento atrasado: mientras el tiempo del stream no pase el fin de la ventana más la gracia. Después se descarta.",
            "The grace period decides how long a late event is still accepted: as long as stream time has not passed the window end plus the grace period. After that it is dropped.")));
      };
      draw();
    } });

  // 6. Schema compatibility
  LABS.push({ id: "esquemas", sec: "A", title: () => t("Compatibilidad de esquemas", "Schema compatibility"),
    reto: () => pre() + t("con BACKWARD, ¿podés agregar un campo sin valor por defecto?", "with BACKWARD, can you add a field without a default value?"),
    render(box) {
      let mode = "BACKWARD", chg = "add-nd";
      const ok = { BACKWARD: { "add-d": 1, "add-nd": 0, "del-d": 1, "del-nd": 1 }, FORWARD: { "add-d": 1, "add-nd": 1, "del-d": 1, "del-nd": 0 }, FULL: { "add-d": 1, "add-nd": 0, "del-d": 1, "del-nd": 0 }, NONE: { "add-d": 1, "add-nd": 1, "del-d": 1, "del-nd": 1 } };
      const why = () => ({ BACKWARD: t("El esquema nuevo tiene que poder leer datos escritos con el anterior.", "The new schema must be able to read data written with the previous one."),
        FORWARD: t("El esquema anterior tiene que poder leer datos escritos con el nuevo.", "The previous schema must be able to read data written with the new one."),
        FULL: t("Tiene que valer en los dos sentidos.", "It must hold in both directions."), NONE: t("No se verifica nada: el riesgo es todo tuyo.", "Nothing is checked: the risk is all yours.") });
      const first = () => ({ BACKWARD: t("Primero se actualizan los consumidores.", "Upgrade the consumers first."), FORWARD: t("Primero se actualizan los productores.", "Upgrade the producers first."),
        FULL: t("Productores y consumidores se actualizan en cualquier orden.", "Producers and consumers can be upgraded in any order."), NONE: t("Hay que coordinar el cambio a mano.", "The change has to be coordinated by hand.") });
      const draw = () => box.replaceChildren(
        el("div", { class: "ctls" },
          pick(t("Modo del subject", "Subject mode"), [["BACKWARD", t("BACKWARD (por defecto)", "BACKWARD (default)")], ["FORWARD"], ["FULL"], ["NONE"]], mode, x => { mode = x; draw(); }),
          pick(t("Cambio", "Change"), [["add-d", t("Agregar un campo con valor por defecto", "Add a field with a default value")], ["add-nd", t("Agregar un campo sin valor por defecto", "Add a field without a default value")],
            ["del-d", t("Borrar un campo que tenía valor por defecto", "Remove a field that had a default value")], ["del-nd", t("Borrar un campo sin valor por defecto", "Remove a field without a default value")]], chg, x => { chg = x; draw(); })),
        out(ok[mode][chg] ? "ok" : "bad", ok[mode][chg] ? t("Schema Registry lo acepta", "Schema Registry accepts it") : t("Schema Registry lo rechaza", "Schema Registry rejects it"), why()[mode] + " " + first()[mode]),
        el("table", { class: "mini" }, el("tr", {}, el("th", {}, t("Cambio", "Change")), ["BACKWARD", "FORWARD", "FULL"].map(m => el("th", {}, m))),
          [["add-d", t("Agregar con default", "Add with default")], ["add-nd", t("Agregar sin default", "Add without default")], ["del-d", t("Borrar con default", "Remove with default")], ["del-nd", t("Borrar sin default", "Remove without default")]]
            .map(r => el("tr", { class: r[0] === chg ? "chg" : "" }, el("td", {}, r[1]), ["BACKWARD", "FORWARD", "FULL"].map(m => el("td", { class: ok[m][r[0]] ? "y" : "n" }, ok[m][r[0]] ? t("sí", "yes") : "no"))))),
        el("p", { class: "fine" }, t("Reglas de Avro. Los modos con sufijo _TRANSITIVE verifican contra todas las versiones anteriores y no solo contra la última.", "Avro rules. Modes with the _TRANSITIVE suffix check against all previous versions and not only the latest one.")));
      draw();
    } });

  // 7. Errors in Connect
  LABS.push({ id: "connect", sec: "C", title: () => t("Un registro falla en Kafka Connect", "A record fails in Kafka Connect"),
    reto: () => pre() + t("¿un conector fuente puede mandar sus registros fallados a una cola de mensajes muertos?", "can a source connector send its failed records to a dead letter queue?"),
    render(box) {
      let kind = "sink", tol = "none", dlq = "si";
      const draw = () => {
        let v;
        if (tol === "none") v = out("bad", t("La tarea queda en FAILED", "The task ends up FAILED"), t("Con errors.tolerance=none, el primer registro que falla en el convertidor o en un transform detiene la tarea. Hay que arreglar la causa y reiniciarla por la API REST.",
          "With errors.tolerance=none, the first record that fails in the converter or in a transform stops the task. You have to fix the cause and restart it through the REST API."));
        else if (kind === "sink" && dlq === "si") v = out("ok", t("El registro va a la cola de mensajes muertos", "The record goes to the dead letter queue"), t("La tarea sigue. Con errors.deadletterqueue.context.headers.enable=true el registro lleva encabezados que dicen qué falló y dónde.",
          "The task carries on. With errors.deadletterqueue.context.headers.enable=true the record carries headers that say what failed and where."));
        else if (kind === "source" && dlq === "si") v = out("warn", t("El registro se saltea, y la cola no aplica", "The record is skipped, and the queue does not apply"), t("La cola de mensajes muertos es solo para sumideros. En una fuente el registro fallado se saltea; para enterarte hace falta errors.log.enable=true.",
          "The dead letter queue is for sinks only. In a source the failed record is skipped; to find out you need errors.log.enable=true."));
        else v = out("warn", t("El registro se saltea en silencio", "The record is skipped silently"), t("La tarea sigue, pero nadie se entera salvo que esté errors.log.enable=true. Tolerar todo sin cola ni log es perder datos sin saberlo.",
          "The task carries on, but nobody notices unless errors.log.enable=true is set. Tolerating everything with no queue and no log means losing data without knowing it."));
        const stages = kind === "sink" ? [t("Tópico", "Topic"), t("Convertidor", "Converter"), "Transforms", t("Conector", "Connector"), t("Destino", "Destination")]
          : [t("Origen", "Origin"), t("Conector", "Connector"), "Transforms", t("Convertidor", "Converter"), t("Tópico", "Topic")];
        box.replaceChildren(
          el("div", { class: "ctls" },
            pick(t("Conector", "Connector"), [["sink", t("Sumidero (de Kafka hacia afuera)", "Sink (from Kafka outwards)")], ["source", t("Fuente (de afuera hacia Kafka)", "Source (from outside into Kafka)")]], kind, x => { kind = x; draw(); }),
            pick("errors.tolerance", [["none", t("none (por defecto)", "none (default)")], ["all"]], tol, x => { tol = x; draw(); }),
            pick("errors.deadletterqueue.topic.name", [["si", t("configurado", "set")], ["no", t("sin configurar", "not set")]], dlq, x => { dlq = x; draw(); })),
          el("div", { class: "pipe" }, stages.map((s, i) => el("span", { class: "stage" + ((kind === "sink" ? i === 1 : i === 3) ? " fail" : "") }, s))),
          v);
      };
      draw();
    } });

  // 8. Safe commit frontier
  LABS.push({ id: "frontera", sec: "A", title: () => t("¿Desde dónde podés retomar?", "Where can you restart?"),
    reto: () => pre() + t("llegaron juntos los offsets 70, 71 y 72. Si terminaron el 70 y el 72 pero no el 71, ¿qué offset confirmás?", "offsets 70, 71 and 72 arrived together. If 70 and 72 are done but 71 is not, which offset do you commit?"),
    render(box) {
      const done = [true, false, true];
      const draw = () => {
        const first = done.indexOf(false), safe = first < 0 ? 73 : 70 + first, rep = first < 0 ? 0 : done.slice(first).filter(Boolean).length;
        box.replaceChildren(
          el("div", { class: "brokers" }, done.map((d, i) => el("button", { class: "broker " + (d ? "up" : "down"), "aria-pressed": String(d), onclick: () => { done[i] = !done[i]; draw(); } },
            el("b", {}, "offset " + (70 + i)), el("span", {}, d ? t("pago terminado", "payment settled") : t("pago en curso", "payment in progress")), el("small", {}, t("tocar para cambiar", "tap to change"))))),
          out(first < 0 ? "ok" : "warn", t("Confirmá ", "Commit ") + safe, first < 0 ? t("Todo terminado. El grupo retoma en 73.", "All settled. The group resumes at 73.")
            : t("El primer registro sin terminar es el " + safe + ". Confirmar más adelante lo saltearía en una caída." + (rep ? " Al retomar se repite también lo ya terminado después de él: protegelo con un ID de evento." : ""),
              "The first unfinished record is " + safe + ". Committing further ahead would skip it on a crash." + (rep ? " On restart, what was already finished after it runs again too: protect it with an event ID." : ""))),
          el("p", { class: "note" }, t("El offset confirmado es el próximo a leer. Con trabajo en paralelo, la frontera segura es el primer registro sin terminar de cada partición.", "The committed offset is the next one to read. With parallel work, the safe frontier is the first unfinished record of each partition.")));
      };
      draw();
    } });

  // 9. Ten seconds of traffic
  LABS.push({ id: "lag", sec: "O", title: () => t("Diez segundos de tráfico", "Ten seconds of traffic"),
    reto: () => pre() + t("entran 5 offsets por segundo y se procesan 4. Si el atraso arranca en 10, ¿cuánto es a los diez segundos?", "5 offsets come in per second and 4 are processed. If the backlog starts at 10, what is it after ten seconds?"),
    render(box) {
      let arr = 5, cap = 4; const nums = Array.from({ length: 13 }, (_, i) => [i]);
      const draw = () => {
        const end = 100 + 10 * arr, com = Math.min(end, 90 + 10 * cap), lag = end - com;
        box.replaceChildren(
          el("div", { class: "ctls" }, pick(t("Llegan por segundo", "Arriving per second"), nums, arr, v => { arr = +v; draw(); }), pick(t("Se procesan por segundo", "Processed per second"), nums, cap, v => { cap = +v; draw(); })),
          el("div", { class: "timeline" }, [[t("fin nuevo", "new end"), end], [t("commit nuevo", "new commit"), com], [t("lag en offsets", "offset lag"), lag]].map(x => el("div", { class: "trec t1" }, el("b", {}, x[1]), el("span", {}, x[0])))),
          out(lag > 10 ? "warn" : "ok", lag > 10 ? t("El atraso crece", "The backlog grows") : lag < 10 ? t("El atraso baja", "The backlog shrinks") : t("El atraso se mantiene", "The backlog holds"),
            t("Arranca con fin 100 y commit 90. A ritmo parejo durante diez segundos, el atraso pasa de 10 a " + lag + ".", "It starts at end 100 and commit 90. At steady rates for ten seconds, the backlog moves from 10 to " + lag + ".")),
          el("p", { class: "fine" }, t("El modelo supone registros sin huecos y confirmados enseguida. El lag en offsets no dice cuánta plata falta: eso se mide en el destino.", "This model assumes gapless records that are committed immediately. Offset lag does not say how much money is missing: that is measured at the destination.")));
      };
      draw();
    } });

  window.LABS = LABS;
})();
