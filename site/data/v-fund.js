// The animations of Fundamentals. Their format is in anim.js. A question names its own in v; a flashcard, in CARD_ANIM.
// A tip uses other data than the question, names no option as the right one, and stops before the consequence.
(() => {
  const { B, L, R, A, X, row } = window.AK, D = window.ANIM;
  const REC = ["registro", "record"], PROD = ["productor", "producer"], OVEN = ["horno-7", "oven-7"], OVEN9 = ["horno-9", "oven-9"];
  // A log with its name on the left. Three of them fit, at y 14, 84 and 154.
  const log = (k, y, name, w = 290, x = 330) => ({ ["l" + k]: L(x, y, w, 46), ["n" + k]: X(x - 10, y + 28, name, "", "end") });
  const three = { ...log(0, 14, "P0"), ...log(1, 84, "P1"), ...log(2, 154, "P2") };
  const at = (y, i, w = 36) => [340 + i * (w + 5), y + 10];
  const rec = (y, i, name, cls, w) => R(...at(y, i, w), name, cls, w);

  // F1
  D["key-order"] = [3,
    ["El productor toma la clave del registro y saca un número de ella.", "The producer takes the key of the record and works out a number from it.", { ...three, p: B(20, 84, 110, 46, PROD), r1: R(35, 140, OVEN, "hot", 80) }],
    ["Con ese número y la cantidad de particiones hace una cuenta. El resto dice adónde va.", "With that number and the count of partitions it does a sum. The remainder says where it goes.", { c: B(150, 84, 125, 46, ["número 14", "number 14"], "gold", ["14 entre 3: resto 2", "14 by 3: rest 2"]), r1: rec(154, 0, OVEN, "hot", 80) }],
    ["Llega otro registro con la misma clave. ¿Qué número sale, y qué resto da?", "Another record comes with the same key. Which number comes out, and which remainder?", { r2: R(35, 140, OVEN, "hot", 80) }],
    ["Los mismos: cae en la misma partición, detrás del primero. Así quedan en orden entre ellos.", "The same ones: it lands in the same partition, behind the first. That keeps them in order.", { r2: rec(154, 1, OVEN, "hot", 80) }],
    ["Otra clave puede dar otra partición. Entre dos particiones no hay ningún orden.", "Another key may give another partition. Between two partitions there is no order at all.", { r3: rec(14, 0, OVEN9, "", 80), c: B(150, 84, 125, 46, ["número 9", "number 9"], "gold", ["9 entre 3: resto 0", "9 by 3: rest 0"]) }],
  ];
  // F2
  D["order-scope"] = [3,
    ["Dos puertas de un depósito, cada una con su propio cuaderno. Quien entra se anota abajo del último.", "Two doors of a warehouse, each with its own notebook. Whoever comes in signs below the last one.", { ...log(0, 40, ["cuaderno 0", "book 0"]), ...log(1, 130, ["cuaderno 1", "book 1"]), a0: rec(40, 0, "Ana"), a1: rec(40, 1, "Leo") }],
    ["En el otro cuaderno también se anotan, a su propio ritmo.", "In the other book people sign too, at its own pace.", { b0: rec(130, 0, "Eva"), b1: rec(130, 1, "Tom"), b2: rec(130, 2, "Sol") }],
    ["Alguien lee los dos cuadernos. ¿Puede saber si Leo entró antes que Eva? ¿Y si Leo entró antes que Ana?", "Someone reads both books. Can they tell whether Leo came in before Eva? And whether Leo came in before Ana?", { v: B(30, 84, 110, 46, ["quien lee", "reader"], "hot"), x0: A(145, 100, 225, 70), x1: A(145, 116, 225, 146), a1: rec(40, 1, "Leo", "gold") }],
    ["Solo lo segundo. Adentro de una partición el orden es seguro; entre particiones no existe.", "Only the second. Inside one partition the order is certain; between partitions there is none.", { a0: rec(40, 0, "Ana", "ok"), a1: rec(40, 1, "Leo", "ok") }],
  ];
  // F30
  D["offset-place"] = [2,
    ["Cada registro que entra recibe el número siguiente. Acá ya van tres.", "Each record that comes in gets the next number. Three are in so far.", { ...log(0, 40, "P0"), ...log(1, 130, "P1"), ...row("a", 340, 50, ["0", "1", "2"]) }],
    ["Ahora un registro del mismo tópico entra en la otra partición, que está vacía. ¿Qué número recibe?", "Now a record of the same topic goes into the other partition, which is empty. Which number does it get?", { b0: R(120, 140, "?", "hot"), x: A(165, 153, 285, 153) }],
    ["El 0: cada partición cuenta por su lado. El offset es un lugar adentro de una partición.", "Number 0: each partition counts on its own. The offset is a place inside one partition.", { b0: rec(130, 0, "0", "ok"), x: null }],
    ["Por eso hay dos registros con offset 0. Para nombrar uno hacen falta tópico, partición y offset.", "So there are two records with offset 0. To name one you need topic, partition and offset.", { a0: R(340, 50, "0", "ok") }],
  ];
  // F3
  D["mod-change"] = [3,
    ["Con 3 particiones, la clave horno-9 da el número 15. Resto de dividir por 3: 0.", "With 3 partitions, the key oven-9 gives number 15. Remainder of dividing by 3: 0.", { ...log(0, 4, "P0"), ...log(1, 57, "P1"), ...log(2, 110, "P2"), c: B(60, 100, 170, 50, ["número 15", "number 15"], "gold", ["15 entre 3: resto 0", "15 by 3: rest 0"]), r0: rec(4, 0, OVEN9, "hot", 80), r1: rec(4, 1, OVEN9, "hot", 80) }],
    ["Se agrega una partición.", "One partition is added.", { ...log(3, 163, "P3") }],
    ["Llega otro registro de horno-9. El número es el mismo, 15, pero ahora se divide por 4. ¿Qué resto da?", "Another record of oven-9 comes. The number is the same, 15, but now it is divided by 4. Which remainder?", { c: B(60, 100, 170, 50, ["número 15", "number 15"], "gold", ["15 entre 4: resto ?", "15 by 4: rest ?"]), r2: R(105, 163, OVEN9, "hot", 80) }],
    ["Da 3: va a P3. Los viejos no se movieron, así que la historia de esa clave quedó partida en dos.", "It gives 3: it goes to P3. The old ones did not move, so the history of that key is split in two.", { c: B(60, 100, 170, 50, ["número 15", "number 15"], "gold", ["15 entre 4: resto 3", "15 by 4: rest 3"]), r2: rec(163, 0, OVEN9, "ok", 80) }],
    ["Alguna clave puede tener suerte: el 14 da 2 con 3 y con 4. Pero no se puede contar con eso.", "Some key may be lucky: 14 gives 2 with 3 and with 4. But you cannot count on that.", { s0: rec(110, 0, OVEN, "", 80), s1: rec(110, 1, OVEN, "", 80) }],
  ];
  // F4
  D["partition-count"] = [3,
    ["Un tópico con tres particiones. Cada una guarda sus registros, con sus números.", "A topic with three partitions. Each one keeps its records, with their numbers.", { ...log(0, 4, "P0"), ...log(1, 57, "P1"), ...log(2, 110, "P2"), ...row("a", 340, 14, ["0", "1", "2"]), ...row("b", 340, 67, ["0", "1"]), ...row("c", 340, 120, ["0", "1", "2", "3"]) }],
    ["Agregar una es fácil: aparece un log vacío, y nada de lo que había se mueve.", "Adding one is easy: an empty log appears, and nothing that was there moves.", { ...log(3, 163, "P3") }],
    ["Ahora imaginá sacar P1. ¿Adónde van sus registros? ¿Con qué número? ¿Y los señaladores que apuntaban ahí?", "Now imagine taking P1 away. Where do its records go? With which number? And the bookmarks that pointed there?", { b0: R(340, 67, "0", "bad"), b1: R(381, 67, "1", "bad"), q: X(150, 85, "?", "big") }],
    ["No hay respuesta que respete el orden, así que Kafka no deja achicar. Se crea otro tópico y se copian los datos.", "No answer keeps the order, so Kafka does not let you go down. You create another topic and copy the data.", { q: X(150, 85, ["no se puede", "not allowed"], "big bad") }],
  ];
  // F5 and F6: the same count with two outcomes.
  const five = down => Object.fromEntries([0, 1, 2, 3, 4].map(i => ["k" + i, B(15 + i * 124, 70, 112, 56, "broker " + (i + 1), i < down ? "off" : "ok", i < down ? ["caído", "down"] : i === 4 ? ["líder", "leader"] : ["al día", "up to date"])]));
  const trio = down => Object.fromEntries([0, 1, 2, 3, 4].map(i => ["k" + i, i > 2 ? null : B(100 + i * 155, 70, 140, 56, "broker " + (i + 1), i < down ? "off" : "ok", i < down ? ["caído", "down"] : ["al día", "up to date"])]));
  const minTip = [
    ["Cinco copias de una partición. El tópico pide un mínimo de tres al día para aceptar escrituras con acks=all.", "Five copies of a partition. The topic asks for at least three up to date to accept writes with acks=all.", { ...five(0), m: X(320, 40, ["mínimo: 3 · al día: 5", "minimum: 3 · up to date: 5"], "big") }],
    ["Se cae un broker. Quedan cuatro, y cuatro es más que tres.", "One broker goes down. Four remain, and four is more than three.", { ...five(1), m: X(320, 40, ["mínimo: 3 · al día: 4", "minimum: 3 · up to date: 4"], "big") }],
    ["La cuenta es siempre la misma: cuántas quedan al día, contra el mínimo. Hacela con los números de la pregunta.", "The count is always the same: how many are still up to date, against the minimum. Do it with the numbers of the question.", { r: X(320, 165, ["¿quedan al día ≥ mínimo?", "up to date ≥ minimum?"], "big hot") }],
  ];
  D["min-ok"] = [3, ...minTip,
    ["Tres copias y un mínimo de dos. Cae una y quedan dos: alcanza, y se sigue escribiendo.", "Three copies and a minimum of two. One falls and two remain: enough, and writes go on.", { ...trio(1), m: X(320, 40, ["mínimo: 2 · al día: 2", "minimum: 2 · up to date: 2"], "big"), r: X(320, 165, ["2 ≥ 2: se escribe", "2 ≥ 2: writes go on"], "big ok") }],
  ];
  D["min-low"] = [3, ...minTip,
    ["Tres copias y un mínimo de dos. Caen dos y queda una: el productor recibe NotEnoughReplicas.", "Three copies and a minimum of two. Two fall and one remains: the producer gets NotEnoughReplicas.", { ...trio(2), m: X(320, 40, ["mínimo: 2 · al día: 1", "minimum: 2 · up to date: 1"], "big"), r: X(320, 165, ["1 < 2: se rechaza", "1 < 2: rejected"], "big bad") }],
    ["Leer sigue funcionando. El mínimo solo frena las escrituras con acks=all.", "Reading still works. The minimum only stops writes with acks=all.", { r: X(320, 165, ["escribir: no · leer: sí", "writing: no · reading: yes"], "big") }],
  ];
  // F7
  const pair = (lead, foll) => ({ p: B(15, 84, 105, 50, PROD), lb: B(215, 20, 110, 46, ["líder", "leader"], lead), fb: B(215, 150, 110, 46, ["seguidor", "follower"], foll), ll: L(345, 20, 280, 46), fl: L(345, 150, 280, 46) });
  D["acks-one"] = [3,
    ["El productor manda un registro al líder, que lo escribe en su log.", "The producer sends a record to the leader, which writes it to its log.", { ...pair("", ""), ...row("a", 355, 30, ["0", "1"]), ...row("b", 355, 160, ["0", "1"]), n: R(437, 30, "2", "hot"), x: A(125, 95, 208, 50) }],
    ["Con acks=1 el líder contesta en ese momento. El productor ya tiene su confirmación.", "With acks=1 the leader answers right then. The producer already has its acknowledgment.", { x: A(208, 58, 125, 103, "ok"), ok: X(160, 45, "ack", "ok") }],
    ["El seguidor todavía no pidió ese registro. ¿Qué tendría que pasar justo ahora para que se pierda?", "The follower has not asked for that record yet. What would have to happen right now for it to be lost?", { q: X(455, 184, "?", "big hot") }],
    ["Que se caiga el líder. El registro confirmado estaba solo ahí.", "The leader has to fail. The acknowledged record was only there.", { lb: B(215, 20, 110, 46, ["líder", "leader"], "off", ["caído", "down"]), n: R(437, 30, "2", "bad"), x: null, ok: null }],
    ["El seguidor pasa a ser el líder, y nunca lo tuvo. Se perdió algo que el productor daba por guardado.", "The follower becomes the leader, and it never had it. Something the producer took for stored is lost.", { fb: B(215, 150, 110, 46, ["líder nuevo", "new leader"], "ok"), q: null }],
  ];
  // F8, F9 and F10 share the drawing of three copies.
  const copies = (n, extra = {}) => {
    const out = {}; ["A", "B", "C"].forEach((c, k) => { const y = 14 + k * 70; Object.assign(out, { ["b" + c]: B(15, y, 150, 46, (k ? ["seguidor ", "follower "] : ["líder ", "leader "]).map(s => s + c), (extra[c] || "")), ["w" + c]: L(180, y, 300, 46) }); for (let i = 0; i < 6; i++) out[c + i] = i < n[k] ? R(190 + i * 41, y + 10, i, extra["r" + c] || "") : null; }); return out;
  };
  D["in-sync"] = [3,
    ["Tres copias de una partición. El líder tiene seis registros, y los otros dos le van pidiendo.", "Three copies of a partition. The leader has six records, and the other two keep asking it for them.", copies([6, 5, 5])],
    ["B pide seguido y alcanza al líder. C dejó de pedir hace un buen rato y se quedó en tres.", "B asks often and catches up with the leader. C stopped asking a good while ago and stayed at three.", copies([6, 6, 3], { C: "dim" })],
    ["Kafka lleva una lista de las copias en las que confía. ¿A quién anotarías? ¿El líder se cuenta a sí mismo?", "Kafka keeps a list of the copies it trusts. Who would you write down? Does the leader count itself?", { q: X(560, 110, "?", "big hot") }],
    ["Las que están al día con el líder, y él también: A y B. Esa lista es el ISR.", "The ones up to date with the leader, and the leader too: A and B. That list is the ISR.", { ...copies([6, 6, 3], { A: "ok", B: "ok", C: "off" }), q: X(560, 110, "ISR: A, B", "big ok") }],
    ["Si C vuelve a pedir y se pone al día, entra de nuevo.", "If C asks again and catches up, it comes back in.", { ...copies([6, 6, 6], { A: "ok", B: "ok", C: "ok" }), q: X(560, 110, "ISR: A, B, C", "big ok") }],
  ];
  D["unclean"] = [3,
    ["A y B están al día. C se quedó atrás: le faltan tres registros que ya se confirmaron.", "A and B are up to date. C fell behind: it lacks three records that were already acknowledged.", copies([6, 6, 3], { C: "dim" })],
    ["Se apagan A y B. La única copia viva es C.", "A and B go off. The only copy alive is C.", copies([6, 6, 3], { A: "off", B: "off", C: "hot" })],
    ["Si C pasara a ser el líder, los registros 3, 4 y 5 no existirían más. La otra salida es esperar. ¿Qué elige Kafka si nadie le dice nada?", "If C became the leader, records 3, 4 and 5 would no longer exist. The other way out is to wait. What does Kafka choose if nobody says anything?", { q: X(560, 110, "?", "big hot"), A3: R(313, 24, "3", "bad"), A4: R(354, 24, "4", "bad"), A5: R(395, 24, "5", "bad") }],
    ["Espera. La partición queda sin líder hasta que vuelva A o B, y no se pierde nada.", "It waits. The partition has no leader until A or B comes back, and nothing is lost.", { q: X(560, 110, ["sin líder", "no leader"], "big bad") }],
    ["Vuelve B, con todo. Recién ahí hay líder. Aceptar a C sería la elección unclean, que viene apagada.", "B comes back, with everything. Only then is there a leader. Accepting C would be the unclean election, which is off by default.", { ...copies([6, 6, 3], { A: "off", B: "ok", C: "dim" }), bB: B(15, 84, 150, 46, ["líder B", "leader B"], "ok"), q: null }],
  ];
  D["high-watermark"] = [2,
    ["Las tres copias están en el ISR, pero cada una va por un lugar distinto: 6, 5 y 4 registros.", "All three copies are in the ISR, but each one is at a different place: 6, 5 and 4 records.", copies([6, 5, 4])],
    ["Si el líder se cayera ahora, cualquiera de las otras podría reemplazarlo. ¿Qué registros seguirían existiendo seguro?", "If the leader failed now, either of the others could take its place. Which records would still exist for certain?", { ...copies([6, 5, 4], { A: "off" }), q: X(560, 110, "?", "big hot") }],
    ["Los que tienen las tres: del 0 al 3. Ese límite es el high watermark.", "The ones all three have: 0 to 3. That limit is the high watermark.", { ...copies([6, 5, 4], { rC: "ok" }), h: L(349, 6, 4, 208, "ok"), q: null, z: X(560, 105, "high watermark", "ok") }],
    ["Un consumidor lee solo hasta ahí. Así nunca ve algo que después podría desaparecer.", "A consumer reads only up to there. So it never sees something that could disappear later.", { z2: X(560, 125, ["se lee hasta acá", "read up to here"], "") }],
  ];
  // F11 and F12
  const temps = (list, y = 50) => Object.fromEntries(list.map((n, i) => ["t" + i, n && R(30 + i * 97, y, n[0], n[1] || "", 90)]));
  const O7 = v => ["h7 = " + v, "o7 = " + v], O9 = v => ["h9 = " + v, "o9 = " + v];
  D["compact-keep"] = [3,
    ["Dos hornos avisan su temperatura. Cada aviso nuevo va al final del log; los anteriores siguen ahí.", "Two ovens report their temperature. Each new report goes to the end of the log; the earlier ones stay.", { w: L(20, 40, 600, 46), ...temps([[O7(180)], [O9(200)], [O7(190)], [O7(210)], [O9(195)]]) }],
    ["Hay un limpiador que pasa cada tanto, no con cada escritura.", "There is a cleaner that comes by now and then, not on each write.", { c: B(20, 130, 120, 46, ["limpiador", "cleaner"], "gold") }],
    ["Pasa por la parte vieja, y mira clave por clave. ¿Con qué se queda de cada una? ¿Y qué había en el log un minuto antes?", "It goes over the old part, key by key. What does it keep of each one? And what was in the log a minute before?", { c: B(200, 130, 120, 46, ["limpiador", "cleaner"], "gold"), x: A(260, 125, 260, 92) }],
    ["De cada clave queda al menos el último valor. Los de antes se van.", "At least the last value of each key stays. The earlier ones go.", { ...temps([null, null, null, [O7(210), "ok"], [O9(195), "ok"]]), x: null }],
    ["Llega otro aviso de h7: hasta la próxima limpieza hay dos. Por eso dice «al menos».", "Another report of o7 comes: until the next cleaning there are two. That is why it says “at least”.", { t5: R(515, 50, O7(220), "hot", 90) }],
  ];
  D["tombstone"] = [3,
    ["Un tópico compactado: de cada horno queda el último valor.", "A compacted topic: the last value of each oven stays.", { w: L(20, 40, 600, 46), ...temps([[O7(210)], [O9(195)]]) }],
    ["El horno 7 se vendió, y su clave tiene que irse. Pero el limpiador nunca saca el último valor de una clave.", "Oven 7 was sold, and its key has to go. But the cleaner never takes out the last value of a key.", { t0: R(30, 50, O7(210), "bad", 90), c: B(20, 130, 120, 46, ["limpiador", "cleaner"], "gold") }],
    ["Lo único que se puede hacer es escribir otro. ¿Qué valor diría «acá ya no hay nada»?", "The only thing you can do is write another one. Which value would say “there is nothing here any more”?", { t2: R(224, 50, ["h7 = ?", "o7 = ?"], "hot", 90) }],
    ["Un null. Ese registro es un tombstone: le avisa al limpiador que saque la clave.", "A null. That record is a tombstone: it tells the cleaner to remove the key.", { t2: R(224, 50, ["h7 = null", "o7 = null"], "gold", 90) }],
    ["El valor viejo se va. El tombstone queda un tiempo más, para que los lectores lleguen a verlo, y después se va también.", "The old value goes. The tombstone stays a while longer, so that readers get to see it, and then it goes too.", { t0: null, z: X(269, 105, "delete.retention.ms", "sm") }],
  ];
  // F13 and the card of cleanup.policy
  const ways = { w1: L(20, 30, 290, 46), w2: L(330, 30, 290, 46), ...row("a", 30, 40, ["1h", "2h", "3h", "9d", "9d"].reverse(), "", 48), ...row("b", 340, 40, [["h7", "o7"], ["h9", "o9"], ["h7", "o7"], ["h9", "o9"], ["h7", "o7"]], "", 48) };
  D["two-cleanups"] = [3,
    ["El mismo problema, un log que crece, con dos formas de limpiar.", "The same problem, a log that grows, with two ways to clean.", ways],
    ["La primera mira la edad: saca lo más viejo, tenga la clave que tenga.", "The first looks at age: it takes out the oldest part, whatever its key.", { a0: R(30, 40, "9d", "bad", 48), a1: R(83, 40, "9d", "bad", 48), y1: X(165, 105, ["mira la edad", "looks at age"], "hot") }],
    ["La segunda mira la clave: deja el último de cada una. Cada forma es una palabra en cleanup.policy, y se pueden usar juntas. ¿Cómo las llamarías?", "The second looks at the key: it leaves the last one of each. Each way is one word in cleanup.policy, and they can go together. What would you call them?", { b0: R(340, 40, ["h7", "o7"], "bad", 48), b1: R(393, 40, ["h9", "o9"], "bad", 48), b2: R(446, 40, ["h7", "o7"], "bad", 48), y2: X(475, 105, ["mira la clave", "looks at the key"], "hot") }],
    ["delete y compact. Con «compact,delete» se aplican las dos.", "delete and compact. With “compact,delete” both apply.", { z1: X(165, 145, "delete", "big ok"), z2: X(475, 145, "compact", "big ok") }],
    ["Si no se configura nada, un tópico usa delete.", "With nothing configured, a topic uses delete.", { z1: X(165, 145, ["delete (por defecto)", "delete (default)"], "big ok") }],
  ];
  D["cleanup-default"] = [2,
    ways0(["Un log que crece se puede limpiar de dos formas: por edad, o dejando el último de cada clave.", "A log that grows can be cleaned in two ways: by age, or by leaving the last one of each key."], { y1: X(165, 105, ["por edad: delete", "by age: delete"], "hot"), y2: X(475, 105, ["por clave: compact", "by key: compact"], "hot") }),
    ["Muchos tópicos tienen registros sin clave. ¿Cuál de las dos sirve para cualquier tópico, sin configurar nada?", "Many topics have records with no key. Which of the two works for any topic, with nothing configured?", { q: X(320, 160, "?", "big") }],
    ["La de la edad: delete.", "The one by age: delete.", { q: X(165, 145, "delete", "big ok"), y2: X(475, 105, ["por clave: compact", "by key: compact"], "dim") }],
  ];
  function ways0(says, more) { return [...says, { ...ways, ...more }]; }
  // F14
  const segs = (c1, c2, c3) => ({ s1: L(20, 60, 190, 46, c1), s2: L(225, 60, 190, 46, c2), s3: L(430, 60, 190, 46, c3), ...row("a", 30, 70, ["5h", "5h", "4h"], "", 52), ...row("b", 235, 70, ["4h", "4h", "4h"], "", 52), ...row("d", 440, 70, ["3h", "1h"], "", 52) });
  D["segments"] = [3,
    ["Un log está hecho de tramos, los segmentos. Solo en el último se escribe: es el activo.", "A log is made of stretches, the segments. Only the last one is written to: it is the active one.", { ...segs("", "", "hot"), n3: X(525, 48, ["activo", "active"], "hot"), n1: X(115, 48, ["cerrado", "closed"], "dim"), n2: X(320, 48, ["cerrado", "closed"], "dim") }],
    ["La retención es de dos horas. La limpieza no saca registros sueltos: saca segmentos cerrados enteros.", "Retention is two hours. Cleaning does not take out single records: it takes out whole closed segments.", { s1: L(20, 60, 190, 46, "bad"), s2: L(225, 60, 190, 46, "bad") }],
    ["En el activo hay un registro de hace 3 horas. ¿Lo puede sacar?", "In the active one there is a record from 3 hours ago. Can it take it out?", { s1: null, s2: null, a0: null, a1: null, a2: null, b0: null, b1: null, b2: null, n1: null, n2: null, d0: R(440, 70, "3h", "gold", 52) }],
    ["No, mientras el segmento siga abierto. Por eso se leen registros más viejos que el límite.", "Not while the segment is still open. That is why you can read records older than the limit.", { q: X(525, 135, ["sigue ahí", "still there"], "gold") }],
    ["Cuando se cierra y todo lo que tiene es viejo, se va entero.", "When it closes and all it holds is old, it goes as a whole.", { s3: L(430, 60, 190, 46, "bad"), n3: X(525, 48, ["cerrado", "closed"], "dim"), q: null }],
  ];
  // F15 and the card of retention.ms
  const DAYS = [["L", "M"], ["M", "T"], ["X", "W"], ["J", "T"], ["V", "F"], ["S", "S"], ["D", "S"]];
  const week = cls => Object.fromEntries(DAYS.map((d, i) => ["d" + i, B(20 + i * 87, 60, 78, 50, d, cls(i))]));
  D["week"] = [3,
    ["Es un valor para no olvidar: pensá en cuánto puede estar caído un consumidor sin perder nada.", "This is a value to remember: think how long a consumer can be down without losing anything.", week(() => "")],
    ["Se cae el viernes a la noche y nadie lo ve hasta el lunes. Con un día de historia, ya se perdió el sábado.", "It fails on Friday night and nobody sees it until Monday. With one day of history, Saturday is already lost.", week(i => i > 3 ? "bad" : "")],
    ["El valor por defecto cubre ese fin de semana y deja días para arreglarlo. Ocupa justo un renglón del calendario.", "The default covers that weekend and leaves days to fix it. It takes exactly one row of the calendar.", week(i => i > 3 ? "gold" : "hot")],
    ["Siete días: retention.ms=604800000. Con -1 no hay límite de tiempo.", "Seven days: retention.ms=604800000. With -1 there is no time limit.", { ...week(() => "ok"), z: X(320, 155, "7 × 24 × 60 × 60 × 1000 = 604800000", "ok") }],
  ];
  // F16
  D["metadata-log"] = [3,
    ["El clúster necesita recordar qué tópicos hay, y quién lidera cada partición: son sus metadatos.", "The cluster has to remember which topics there are, and who leads each partition: its metadata.", { b1: B(40, 140, 120, 50, "broker 1"), b2: B(260, 140, 120, 50, "broker 2"), b3: B(480, 140, 120, 50, "broker 3"), m: B(220, 20, 200, 50, ["metadatos", "metadata"], "gold", ["¿dónde?", "where?"]) }],
    ["Antes los guardaba un sistema aparte, que había que instalar y cuidar. En Kafka 4 ya no está.", "A separate system used to keep it, one you had to install and look after. In Kafka 4 it is gone.", { z: B(470, 20, 140, 50, ["sistema aparte", "separate system"], "off") }],
    ["Quedan los nodos de Kafka. Algunos tienen el trabajo de controlador. ¿Qué usa Kafka para guardar cualquier cosa en orden y copiarla?", "The Kafka nodes remain. Some have the job of controller. What does Kafka use to keep anything in order and copy it?", { z: null, b1: B(40, 140, 120, 50, "broker 1", "hot", ["controlador", "controller"]), b2: B(260, 140, 120, 50, "broker 2", "hot", ["controlador", "controller"]), b3: B(480, 140, 120, 50, "broker 3", "hot", ["controlador", "controller"]) }],
    ["Un log. Los controladores lo escriben y se ponen de acuerdo: __cluster_metadata, con KRaft.", "A log. The controllers write it and agree on it: __cluster_metadata, with KRaft.", { m: null, l: L(150, 20, 340, 46), nm: X(320, 88, "__cluster_metadata", "ok"), ...row("r", 160, 30, ["0", "1", "2", "3", "4", "5"], "ok") }],
  ];
  // F17
  const vote = (n, down, x0) => Object.fromEntries([0, 1, 2, 3, 4].map(i => ["v" + i, i < n ? B(x0 + i * 122, 75, 110, 50, ["voto " + (i + 1), "voter " + (i + 1)], i < down ? "off" : "ok") : null]));
  D["majority"] = [3,
    ["Cinco controladores deciden por votos. Para decidir hace falta más de la mitad.", "Five controllers decide by vote. A decision needs more than half.", { ...vote(5, 0, 20), m: X(320, 45, ["mayoría de 5: 3", "majority of 5: 3"], "big") }],
    ["Se caen dos. Quedan tres, que siguen siendo más de la mitad de cinco.", "Two go down. Three remain, still more than half of five.", { ...vote(5, 2, 20), r: X(320, 165, ["3 vivos, hacen falta 3", "3 alive, 3 needed"], "ok") }],
    ["Con uno menos ya no alcanza. Hacé la misma cuenta para el tamaño de la pregunta: ¿cuánto es más de la mitad?", "With one fewer it is not enough. Do the same sum for the size in the question: how much is more than half?", { ...vote(5, 3, 20), r: X(320, 165, ["2 vivos, hacen falta 3", "2 alive, 3 needed"], "bad") }],
    ["De tres, más de la mitad es dos. Puede fallar uno.", "Of three, more than half is two. One can fail.", { ...vote(3, 1, 145), m: X(320, 45, ["mayoría de 3: 2", "majority of 3: 2"], "big"), r: X(320, 165, ["2 vivos, hacen falta 2", "2 alive, 2 needed"], "ok") }],
  ];
  // F18
  D["where-offsets"] = [3,
    ["Un grupo avisa por dónde va en una partición. Es un dato chico, con una clave: grupo, tópico y partición.", "A group reports how far it is in a partition. It is a small piece of data, with a key: group, topic and partition.", { g: B(20, 85, 120, 50, ["grupo caja", "group till"]), r0: R(180, 97, ["caja/P0 = 5", "till/P0 = 5"], "hot", 110) }],
    ["Después avisa de nuevo. De cada clave, solo importa el último.", "Later it reports again. For each key, only the last one matters.", { r0: R(180, 60, ["caja/P0 = 5", "till/P0 = 5"], "dim", 110), r1: R(180, 97, ["caja/P0 = 8", "till/P0 = 8"], "hot", 110) }],
    ["Si se cae el broker que lo atendía, otro tiene que saberlo. ¿Qué tiene Kafka que se copia entre brokers y conserva el último valor de cada clave?", "If the broker that served it fails, another one has to know. What does Kafka have that is copied between brokers and keeps the last value of each key?", { b1: B(440, 30, 170, 46, "broker 1", "off"), b2: B(440, 140, 170, 46, "broker 2", "ok"), q: X(370, 116, "?", "big hot") }],
    ["Un tópico compactado. Este es interno y se llama __consumer_offsets.", "A compacted topic. This one is internal and is called __consumer_offsets.", { q: null, r0: null, b1: null, b2: null, l: L(170, 87, 440, 46, "ok"), z: X(390, 160, "__consumer_offsets", "ok") }],
  ];
  // F19
  D["envelope"] = [3,
    ["Un registro es un sobre que se escribe una sola vez. Después nadie lo cambia.", "A record is an envelope that is written only once. Nobody changes it afterwards.", { p: B(15, 85, 110, 50, PROD), e: L(165, 30, 190, 160), et: X(260, 50, REC, "hot") }],
    ["Más tarde lo lee la caja. Al otro día lo lee la cocina, que ni existía cuando se escribió.", "Later the till reads it. The next day the kitchen reads it, and it did not even exist when it was written.", { g1: B(480, 30, 140, 46, ["grupo caja", "group till"]), g2: B(480, 144, 140, 46, ["grupo cocina", "group kitchen"]), x1: A(475, 53, 362, 90), x2: A(475, 167, 362, 130) }],
    ["Pensá qué puede saber el sobre cuando se cierra. ¿Qué cosa de la lista solo se sabe después?", "Think what the envelope can know when it is closed. Which thing on the list is only known later?", { q: X(260, 120, "?", "big hot") }],
    ["Clave, valor, cabeceras y hora van adentro. El grupo no: es de quien lee, y cada grupo lleva su propia cuenta.", "Key, value, headers and time go inside. The group does not: it belongs to the reader, and each group keeps its own count.", { q: null, f0: R(180, 62, ["clave", "key"], "ok", 160), f1: R(180, 92, ["valor", "value"], "ok", 160), f2: R(180, 122, ["cabeceras", "headers"], "ok", 160), f3: R(180, 152, "timestamp", "ok", 160), g1: B(480, 30, 140, 46, ["grupo caja", "group till"], "bad"), g2: B(480, 144, 140, 46, ["grupo cocina", "group kitchen"], "bad") }],
  ];
  // F20 and the card of message.timestamp.type
  D["clocks"] = [3,
    ["Una app arma un registro a las 10:00. Se queda sin red y lo guarda en su buffer.", "An application builds a record at 10:00. It loses its network and keeps it in its buffer.", { p: B(20, 70, 150, 56, PROD, "", "10:00"), r: R(77, 140, "r", "hot") }],
    ["La red vuelve, y el broker lo escribe a las 10:07.", "The network comes back, and the broker writes it at 10:07.", { b: B(245, 70, 150, 56, "broker", "", "10:07"), r: R(302, 140, "r", "hot"), x1: A(175, 98, 238, 98) }],
    ["Un consumidor lo lee a las 10:30. El registro guarda una sola de las tres horas. Sin configurar nada, el broker escribe lo que le llega. ¿Cuál queda?", "A consumer reads it at 10:30. The record keeps only one of the three times. With nothing configured, the broker writes what it gets. Which one stays?", { c: B(470, 70, 150, 56, ["consumidor", "consumer"], "", "10:30"), r: R(527, 140, "r", "hot"), x2: A(400, 98, 463, 98) }],
    ["Las 10:00: la puso el productor al crearlo. Es CreateTime.", "10:00: the producer set it when it was created. That is CreateTime.", { p: B(20, 70, 150, 56, PROD, "ok", "10:00"), z: X(95, 50, "CreateTime", "ok") }],
    ["Con LogAppendTime, el broker la cambia por la suya: 10:07.", "With LogAppendTime, the broker replaces it with its own: 10:07.", { b: B(245, 70, 150, 56, "broker", "gold", "10:07"), z2: X(320, 50, "LogAppendTime", "gold") }],
  ];
  // F21 and the card of max.message.bytes
  D["size-gates"] = [3,
    ["Un registro grande tiene que pasar por más de una puerta, y cada una tiene su medida.", "A large record has to go through more than one gate, and each one has its own measure.", { r: R(20, 97, "2 MB", "hot", 70), g1: B(170, 60, 130, 100, PROD, "", ["puerta 1", "gate 1"]), g2: B(400, 60, 130, 100, "broker", "", ["puerta 2", "gate 2"]) }],
    ["La primera está en el productor: max.request.size. Ya la agrandaste, y el registro pasa.", "The first is in the producer: max.request.size. You already made it larger, and the record goes through.", { g1: B(170, 60, 130, 100, PROD, "ok", ["puerta 1", "gate 1"]), n1: X(235, 185, "max.request.size", "ok"), r: R(315, 97, "2 MB", "hot", 70) }],
    ["En la segunda se queda. No es cuánto suele llenarse una caja ni cuánto mide un archivo: es lo más grande que un tópico acepta. ¿Qué nombre tendría?", "At the second it stops. It is not how full a box usually gets, nor how large a file is: it is the largest thing a topic accepts. What would its name be?", { g2: B(400, 60, 130, 100, "broker", "bad", ["puerta 2", "gate 2"]), q: X(465, 185, "?", "big hot") }],
    ["max.message.bytes, por tópico. Por defecto es apenas más de 1 MB: 1048588 bytes.", "max.message.bytes, per topic. By default it is barely more than 1 MB: 1048588 bytes.", { q: X(465, 185, "max.message.bytes", "ok"), g2: B(400, 60, 130, 100, "broker", "ok", ["puerta 2", "gate 2"]), r: R(545, 97, "2 MB", "ok", 70) }],
  ];
  // F22
  D["lag-tool"] = [3,
    ["El lag se calcula con dos números: dónde termina el log y dónde está el señalador del grupo.", "Lag comes from two numbers: where the log ends and where the bookmark of the group is.", { l: L(100, 60, 440, 46), ...row("a", 110, 70, ["0", "1", "2", "3", "4", "5", "6", "7"], "", 48), g: X(294, 50, ["señalador", "bookmark"], "hot"), f: X(508, 50, ["final", "end"], "gold") }],
    ["Acá el grupo sigue en el 3 y el log termina en 8: le faltan 5.", "Here the group carries on at 3 and the log ends at 8: 5 are left.", { a3: R(269, 70, "3", "hot", 48), a4: R(322, 70, "4", "hot", 48), a5: R(375, 70, "5", "hot", 48), a6: R(428, 70, "6", "hot", 48), a7: R(481, 70, "7", "hot", 48), z: X(320, 135, "8 − 3 = 5", "big") }],
    ["Kafka trae un script por tema: uno para tópicos, uno para configuración, uno para grupos. ¿De quién es el señalador?", "Kafka has one script per subject: one for topics, one for configuration, one for groups. Whose is the bookmark?", { q: X(320, 180, ["¿de quién es?", "whose is it?"], "hot") }],
    ["Del grupo: kafka-consumer-groups.sh, con --describe y --group.", "The group's: kafka-consumer-groups.sh, with --describe and --group.", { q: X(320, 180, "kafka-consumer-groups.sh --describe --group", "ok") }],
  ];
  // F23
  D["new-group"] = [3,
    ["Un tópico ya tiene cinco registros. Llega un grupo que ya había leído hasta el 2: sigue en el 3, donde está su señalador.", "A topic already has five records. A group that had read up to 2 comes: it carries on at 3, where its bookmark is.", { l: L(100, 60, 480, 46), ...row("a", 110, 70, ["0", "1", "2", "3", "4"], "", 48), g: X(294, 50, ["señalador", "bookmark"], "hot") }],
    ["Ahora llega un grupo nuevo. No tiene señalador, así que tiene que elegir un lado del log.", "Now a new group comes. It has no bookmark, so it has to choose one side of the log.", { g: null, c: B(260, 150, 130, 46, ["grupo nuevo", "new group"], "gold"), x1: A(255, 160, 140, 112), x2: A(395, 160, 400, 112) }],
    ["Existe una opción que se llama --from-beginning. Si hace falta pedirlo, ¿qué pasa cuando nadie lo pide?", "There is an option called --from-beginning. If you have to ask for it, what happens when nobody does?", { x1: A(255, 160, 140, 112, "gold"), z: X(120, 185, "--from-beginning", "gold") }],
    ["Empieza por el final: auto.offset.reset vale latest. Los cinco que ya estaban no aparecen.", "It starts at the end: auto.offset.reset is latest. The five that were already there do not show.", { x1: null, z: null, x2: A(395, 160, 400, 112, "ok"), ...row("a", 110, 70, ["0", "1", "2", "3", "4"], "dim", 48) }],
    ["Ve solo lo que llega después.", "It sees only what comes afterwards.", { a5: R(375, 70, "5", "ok", 48), a6: R(428, 70, "6", "ok", 48) }],
  ];
  // F24
  D["copies-brokers"] = [3,
    ["Un clúster de tres brokers, y una partición con dos copias. Cada copia va a un broker distinto.", "A cluster of three brokers, and a partition with two copies. Each copy goes to a different broker.", { b0: L(40, 50, 160, 90), b1: L(240, 50, 160, 90), b2: L(440, 50, 160, 90), t0: X(120, 160, "broker 1"), t1: X(320, 160, "broker 2"), t2: X(520, 160, "broker 3"), c0: R(75, 82, ["copia 1", "copy 1"], "ok", 90), c1: R(275, 82, ["copia 2", "copy 2"], "ok", 90) }],
    ["¿Por qué no dos en el mismo? Porque se caerían juntas, y la segunda no serviría para nada.", "Why not two on the same one? Because they would fall together, and the second would be no use.", { c1: R(75, 110, ["copia 2", "copy 2"], "bad", 90), b0: L(40, 50, 160, 90, "bad") }],
    ["Entonces cada copia necesita su propio broker. Contá las copias y los brokers de la pregunta.", "So each copy needs a broker of its own. Count the copies and the brokers of the question.", { b0: L(40, 50, 160, 90), c1: R(275, 82, ["copia 2", "copy 2"], "ok", 90) }],
    ["Tres copias y dos brokers: a la tercera no le queda lugar. Kafka no crea el tópico.", "Three copies and two brokers: the third has no place left. Kafka does not create the topic.", { b2: null, t2: null, c2: R(475, 82, ["copia 3", "copy 3"], "bad", 90) }],
  ];
  // F25
  D["who-elects"] = [3,
    ["Se cae el broker que lideraba una partición. Hay que elegir otro entre las copias que están al día.", "The broker that led a partition goes down. Another one has to be chosen among the copies that are up to date.", { b1: B(40, 30, 150, 50, "broker 1", "off", ["era el líder", "was the leader"]), b2: B(245, 30, 150, 50, "broker 2", "ok", ["al día", "up to date"]), b3: B(450, 30, 150, 50, "broker 3", "dim", ["atrasado", "behind"]) }],
    ["Quien elige tiene que saber qué copias están al día, y poder avisarles a todos los brokers.", "Whoever chooses has to know which copies are up to date, and be able to tell all the brokers.", { q: B(220, 140, 200, 50, "?", "hot", ["elige y avisa", "chooses and tells"]), x: A(320, 135, 320, 86) }],
    ["Un cliente no conoce a todo el clúster. Y quien coordina grupos solo sabe de consumidores. ¿Quién lleva los metadatos?", "A client does not know the whole cluster. And whoever coordinates groups only knows about consumers. Who keeps the metadata?", { y1: X(100, 170, ["¿cliente?", "client?"], "dim"), y2: X(540, 170, ["¿coordinador?", "coordinator?"], "dim") }],
    ["El controlador activo. Elige al broker 2, que está al día, y lo anota en los metadatos.", "The active controller. It chooses broker 2, which is up to date, and writes it in the metadata.", { q: B(220, 140, 200, 50, ["controlador activo", "active controller"], "ok", ["elige y avisa", "chooses and tells"]), b2: B(245, 30, 150, 50, "broker 2", "ok", ["líder nuevo", "new leader"]), y1: null, y2: null }],
  ];
  // F26
  D["pull"] = [3,
    ["Mirá a un consumidor: es él quien pide. «Dame desde el 3», y el broker le contesta.", "Look at a consumer: it is the one that asks. “Give me from 3”, and the broker answers.", { l: B(250, 85, 140, 50, ["líder", "leader"], "", ["tiene hasta el 5", "has up to 5"]), c: B(20, 85, 140, 50, ["consumidor", "consumer"], "", ["va por el 3", "is at 3"]), x: A(165, 98, 243, 98, "hot"), y: A(243, 122, 165, 122) }],
    ["Así cada uno va a su ritmo, y el broker no tiene que perseguir a nadie.", "That way each one goes at its own pace, and the broker does not have to chase anyone.", { c: B(20, 85, 140, 50, ["consumidor", "consumer"], "ok", ["va por el 6", "is at 6"]) }],
    ["Del otro lado, un seguidor también necesita los registros del líder, y le falta desde el 4. ¿Quién empieza la conversación?", "On the other side, a follower needs the records of the leader too, and it lacks from 4 on. Who starts the conversation?", { f: B(480, 85, 140, 50, ["seguidor", "follower"], "hot", ["le falta el 4", "lacks 4"]), q: X(435, 75, "?", "big hot") }],
    ["El seguidor, igual que un consumidor: manda un pedido de fetch desde el 4 y agrega lo que recibe.", "The follower, just like a consumer: it sends a fetch request from 4 and appends what it gets.", { q: null, z: X(435, 75, "fetch", "ok"), x2: A(475, 98, 397, 98, "ok"), y2: A(397, 122, 475, 122) }],
    ["Con esos pedidos el líder sabe por dónde va cada copia, y con eso lleva el ISR.", "From those requests the leader knows how far each copy is, and that is how it keeps the ISR.", { f: B(480, 85, 140, 50, ["seguidor", "follower"], "ok", ["al día", "up to date"]) }],
  ];
  // F27
  D["doors"] = [3,
    ["Un edificio con seguridad. En la entrada te piden el documento: ¿quién sos?", "A building with security. At the entrance they ask for your ID: who are you?", { v: B(20, 85, 100, 50, ["visita", "visitor"], "hot"), a: B(170, 60, 130, 100, ["entrada", "entrance"], "", ["¿quién sos?", "who are you?"]) }],
    ["Los pasillos tienen paredes: desde afuera nadie escucha lo que decís.", "The corridors have walls: nobody outside hears what you say.", { p1: L(305, 70, 145, 6), p2: L(305, 144, 145, 6), pt: X(378, 114, ["nadie escucha", "nobody hears"], "") }],
    ["En cada sala hay una persona con una lista: quién puede entrar y quién puede solo mirar. ¿Cuál de los tres controles contesta la pregunta?", "At each room there is a person with a list: who may go in and who may only look. Which of the three checks answers the question?", { r: B(455, 60, 165, 100, ["sala", "room"], "gold", ["lista de permisos", "list of permissions"]) }],
    ["La lista: son las ACL, y las revisa el authorizer del broker.", "The list: those are the ACLs, and the authorizer of the broker checks them.", { r: B(455, 60, 165, 100, ["tópico", "topic"], "ok", "ACL") }],
    ["La entrada es SASL, que dice quién sos. Las paredes son TLS, que cifra. Las cuotas son otra cosa: cuánto podés usar.", "The entrance is SASL, which says who you are. The walls are TLS, which encrypts. Quotas are something else: how much you may use.", { a: B(170, 60, 130, 100, ["entrada", "entrance"], "", "SASL"), pt: X(378, 114, "TLS", "") }],
  ];
  // F28
  const share = (who, n) => ({ ...Object.fromEntries([0, 1, 2].map(i => ["p" + i, B(400, 14 + i * 70, 130, 46, "P" + i)])), ...Object.fromEntries([0, 1, 2, 3].map(i => ["c" + i, i < n ? B(60, 6 + i * 53, 150, 42, ["consumidor " + (i + 1), "consumer " + (i + 1)], i === 3 ? "gold" : "ok") : null])), ...Object.fromEntries([0, 1, 2].map(i => ["x" + i, A(395, 37 + i * 70, 216, 27 + who[i] * 53)])) });
  D["group-share"] = [3,
    ["Tres particiones y un consumidor: le tocan las tres.", "Three partitions and one consumer: it gets all three.", share([0, 0, 0], 1)],
    ["Entran dos más al mismo grupo. Ahora hay una para cada uno.", "Two more join the same group. Now there is one for each.", share([0, 1, 2], 3)],
    ["Entra un cuarto. Cada partición tiene un solo dueño adentro del grupo. ¿Qué le toca?", "A fourth joins. Each partition has a single owner inside the group. What does it get?", { ...share([0, 1, 2], 4), q: X(300, 190, "?", "big hot") }],
    ["Nada: espera. La cantidad de particiones es el máximo que lee en paralelo; con cuatro particiones, cuatro.", "Nothing: it waits. The number of partitions is the most that can read in parallel; with four partitions, four.", { c3: B(60, 165, 150, 42, ["consumidor 4", "consumer 4"], "dim"), q: X(300, 190, ["espera", "waits"], "dim") }],
  ];
  // F29
  const trip = { p: B(15, 84, 105, 50, PROD), lb: B(215, 20, 110, 46, ["líder", "leader"]), fb: B(215, 150, 110, 46, ["seguidores", "followers"]), ll: L(345, 20, 280, 46), fl: L(345, 150, 280, 46), ...row("a", 355, 30, ["0", "1"]), ...row("b", 355, 160, ["0", "1"]) };
  D["acks-all"] = [3,
    ["Tres personajes: el productor, el líder y los seguidores que están al día. Ordenalos con dos preguntas.", "Three characters: the producer, the leader and the followers that are up to date. Put them in order with two questions.", trip],
    ["Primera: los seguidores copian del líder. ¿Pueden copiar algo que el líder todavía no escribió?", "First: the followers copy from the leader. Can they copy something the leader has not written yet?", { x: A(270, 145, 270, 72, "hot"), q: X(300, 115, "?", "big hot") }],
    ["Segunda: con acks=all, el líder promete que el lote está en todos ellos. ¿Puede contestar antes de saberlo?", "Second: with acks=all, the leader promises that all of them have the batch. Can it answer before it knows?", { x: A(208, 58, 125, 95, "hot"), q: X(150, 60, "?", "big hot") }],
    ["1. El productor manda el lote al líder. 2. El líder lo escribe en su log.", "1. The producer sends the batch to the leader. 2. The leader appends it to its log.", { x: A(125, 95, 208, 58, "ok"), q: X(150, 60, "1", "big ok"), n: R(437, 30, "2", "ok"), z2: X(500, 48, "2", "big ok") }],
    ["3. Los seguidores lo piden y lo agregan. 4. Ya lo tienen todos: avanza el high watermark.", "3. The followers fetch it and append it. 4. All of them have it: the high watermark advances.", { x3: A(270, 145, 270, 72, "ok"), z3: X(290, 115, "3", "big ok"), m: R(437, 160, "2", "ok"), h: L(476, 12, 4, 192, "ok"), z4: X(500, 115, "4", "big ok") }],
    ["5. Recién ahí el líder le contesta al productor.", "5. Only then does the leader answer the producer.", { x: A(208, 66, 125, 103, "ok"), q: X(150, 60, "5", "big ok") }],
  ];

  // The flashcards that have no question of their own.
  D["c-segment"] = [2,
    ["El log se escribe en un archivo. Cuando llega a cierto tamaño, se cierra y empieza otro.", "The log is written to a file. When it reaches a certain size, it closes and another one starts.", { s1: L(20, 60, 190, 46, "dim"), s2: L(225, 60, 190, 46, "dim"), s3: L(430, 60, 190, 46, "hot"), n: X(525, 48, ["se está llenando", "filling up"], "hot") }],
    ["Si el tope fuera chico, habría miles de archivos. Es un número redondo, de los grandes. ¿Megas o gigas?", "If the limit were small, there would be thousands of files. It is a round number, and a large one. Megabytes or gigabytes?", { q: X(525, 140, "?", "big hot") }],
    ["Un gigabyte: 1073741824 bytes.", "One gigabyte: 1073741824 bytes.", { q: X(525, 140, "1 GiB", "big ok"), s3: L(430, 60, 190, 46, "ok") }],
  ];
  D["c-min-isr"] = [2,
    ["Con acks=all, este número dice cuántas copias al día hacen falta para aceptar una escritura. El líder cuenta.", "With acks=all, this number says how many up to date copies it takes to accept a write. The leader counts.", { b0: B(60, 70, 150, 56, ["líder", "leader"], "ok", ["al día", "up to date"]), b1: B(245, 70, 150, 56, ["seguidor", "follower"], "ok", ["al día", "up to date"]), b2: B(430, 70, 150, 56, ["seguidor", "follower"], "ok", ["al día", "up to date"]) }],
    ["Se caen los dos seguidores. Con el valor por defecto, el líder solo sigue aceptando. ¿Cuánto vale?", "Both followers go down. With the default, the leader alone keeps accepting. What is its value?", { b1: B(245, 70, 150, 56, ["seguidor", "follower"], "off", ["caído", "down"]), b2: B(430, 70, 150, 56, ["seguidor", "follower"], "off", ["caído", "down"]), q: X(320, 170, "?", "big hot") }],
    ["1. Por eso, con tres copias, conviene subirlo a 2.", "1. That is why, with three copies, it is better to raise it to 2.", { q: X(320, 170, "min.insync.replicas = 1", "big ok") }],
  ];
  D["c-tombstone-time"] = [2,
    ["Un tombstone avisa que una clave se borró. Si desapareciera enseguida, un lector lento nunca se enteraría.", "A tombstone says that a key was deleted. If it disappeared at once, a slow reader would never find out.", { w: L(20, 50, 600, 46), t0: R(30, 60, ["h7 = null", "o7 = null"], "gold", 90), c: B(420, 135, 150, 46, ["lector lento", "slow reader"], "dim") }],
    ["Tiene que esperar lo que tarda alguien que se cayó anoche y volvió esta mañana, con margen.", "It has to wait for someone who went down last night and came back this morning, with some room to spare.", { c: B(180, 135, 150, 46, ["lector lento", "slow reader"], "hot"), x: A(200, 130, 125, 98) }],
    ["Un día: 86400000 ms.", "One day: 86400000 ms.", { z: X(480, 165, "24 × 60 × 60 × 1000", "ok") }],
  ];
  D["c-compression"] = [2,
    ["El productor puede mandar sus lotes comprimidos. El broker los recibe así, ya apretados.", "The producer can send its batches compressed. The broker gets them like that, already packed.", { p: B(20, 85, 130, 50, PROD), b: B(400, 60, 210, 100, "broker"), r: R(200, 97, "zip", "hot", 60), x: A(270, 110, 393, 110) }],
    ["Podría abrirlos y comprimirlos de nuevo a su manera, o guardarlos como vinieron. ¿Qué le cuesta menos? ¿Y de quién sería entonces la decisión?", "It could open them and compress them again its own way, or store them as they came. Which costs less? And whose decision would it be then?", { r: R(475, 128, "zip", "hot", 60), x: null }],
    ["Los guarda como vinieron: el valor es producer, porque manda lo que eligió el productor.", "It stores them as they came: the value is producer, because what the producer chose rules.", { p: B(20, 85, 130, 50, PROD, "ok"), z: X(260, 116, "compression.type = producer", "ok") }],
  ];
  const plain = n => Object.fromEntries([0, 1, 2].map(i => ["l" + i, i < n ? L(240, 30 + i * 62, 350, 46, "ok") : null]));
  D["c-partitions"] = [2,
    ["Alguien crea un tópico y no dice cuántas particiones quiere. El broker tiene que elegir por él.", "Someone creates a topic and does not say how many partitions. The broker has to choose for them.", { u: B(20, 85, 150, 50, ["tópico nuevo", "new topic"], "hot", ["¿cuántas?", "how many?"]) }],
    ["Elige lo mínimo que puede llamarse tópico. Con eso, ¿cuántos consumidores de un grupo pueden leer a la vez?", "It chooses the least that can be called a topic. With that, how many consumers of a group can read at once?", { q: X(400, 116, "?", "big hot") }],
    ["1: un solo log, y un solo consumidor por grupo. Casi siempre conviene decirlo a propósito.", "1: a single log, and a single consumer per group. It is nearly always better to say it on purpose.", { q: null, ...plain(1), n: X(415, 100, "num.partitions = 1", "ok") }],
  ];
  D["c-replication"] = [2,
    ["Se crea un tópico sin decir cuántas copias quiere. El valor por defecto es de los que no protegen.", "A topic is created without saying how many copies. The default is one of those that do not protect.", { b0: L(40, 50, 160, 90), b1: L(240, 50, 160, 90), b2: L(440, 50, 160, 90), t0: X(120, 160, "broker 1"), t1: X(320, 160, "broker 2"), t2: X(520, 160, "broker 3"), q: X(120, 102, "?", "big hot") }],
    ["Se cae el broker 1, y el tópico deja de estar. ¿Cuántas copias había?", "Broker 1 goes down, and the topic is gone. How many copies were there?", { b0: L(40, 50, 160, 90, "bad"), t0: X(120, 160, ["broker 1, caído", "broker 1, down"], "bad") }],
    ["1: la del líder y ninguna más. En producción se piden tres.", "1: the leader's and no other. In production you ask for three.", { q: R(75, 82, ["copia 1", "copy 1"], "bad", 90), z: X(320, 30, "default.replication.factor = 1", "ok") }],
  ];
  D["c-auto-create"] = [2,
    ["Una app quiere escribir en «pedidos», pero alguien tipeó «pedids». Ese tópico no existe.", "An application wants to write to “orders”, but someone typed “ordres”. That topic does not exist.", { p: B(20, 85, 120, 50, "app"), r: R(180, 97, ["pedids", "ordres"], "hot", 80), b: B(420, 60, 190, 100, "broker"), x: A(265, 110, 413, 110) }],
    ["El broker puede devolver un error o crear el tópico y seguir. Lo que hace por defecto es cómodo para probar, y molesto cuando hay un error de tipeo.", "The broker can return an error, or create the topic and go on. What it does by default is handy for trying things, and a nuisance when there is a typo.", { q: X(515, 190, "?", "big hot") }],
    ["true: lo crea, y nadie se entera del error. Por eso muchos lo apagan en producción.", "true: it creates it, and nobody hears of the mistake. That is why many turn it off in production.", { q: null, n: R(475, 125, ["pedids", "ordres"], "ok", 80), z: X(515, 190, "auto.create.topics.enable = true", "ok") }],
  ];
  D["c-offsets-copies"] = [2,
    ["Todos los grupos guardan su señalador en un mismo tópico interno.", "All the groups keep their bookmark in one internal topic.", { l: L(170, 87, 300, 46, "gold"), z: X(320, 155, "__consumer_offsets", "gold"), g1: B(20, 20, 120, 42, ["grupo caja", "group till"]), g2: B(20, 90, 120, 42, ["grupo cocina", "group kitchen"]), g3: B(20, 160, 120, 42, ["grupo pagos", "group payments"]) }],
    ["Si se perdiera, ninguno sabría por dónde iba. No es un tópico para dejar con una sola copia. ¿Cuántas le darías?", "If it were lost, none of them would know where they were. It is not a topic to leave with a single copy. How many would you give it?", { q: X(560, 118, "?", "big hot") }],
    ["3, aunque los tópicos comunes salgan con 1.", "3, even though ordinary topics come with 1.", { q: X(560, 118, ["3 copias", "3 copies"], "big ok") }],
  ];
  D["c-offsets-time"] = [3,
    ["Un grupo se queda sin miembros. Su señalador sigue guardado, esperando.", "A group is left with no members. Its bookmark is still kept, waiting.", { ...week(() => ""), g: B(20, 135, 150, 46, ["grupo vacío", "empty group"], "dim") }],
    ["Si vuelve pronto, sigue donde iba. Si tarda demasiado, el señalador se borra y empieza como un grupo nuevo.", "If it comes back soon, it carries on where it was. If it takes too long, the bookmark is deleted and it starts as a new group.", { g: B(20, 135, 150, 46, ["grupo vacío", "empty group"], "hot"), x: A(180, 158, 600, 158) }],
    ["No tendría sentido guardarlo mucho menos que los datos. ¿Cuánto duran los datos por defecto?", "It would make no sense to keep it much less than the data. How long does the data last by default?", { ...week(() => "hot") }],
    ["Siete días también: 10080 minutos.", "Seven days as well: 10080 minutes.", { ...week(() => "ok"), z: X(480, 200, "7 × 24 × 60 = 10080", "ok") }],
  ];
  D["c-txn-isr"] = [2,
    ["El estado de las transacciones vive en otro tópico interno, con tres copias. Es delicado: ahí dice qué se confirmó.", "The state of the transactions lives in another internal topic, with three copies. It is delicate: it says what was committed.", trio(0)],
    ["Tiene que poder perder un broker y seguir aceptando, pero nunca con una sola copia. ¿Cuál es el mínimo?", "It has to be able to lose one broker and keep accepting, but never with a single copy. What is the minimum?", { ...trio(1), q: X(320, 170, "?", "big hot") }],
    ["2. Los tópicos comunes vienen con 1; este ya viene protegido.", "2. Ordinary topics come with 1; this one already comes protected.", { q: X(320, 170, "transaction.state.log.min.isr = 2", "big ok") }],
  ];

  window.CARD_ANIM = Object.assign(window.CARD_ANIM || {}, {
    "cleanup.policy": "cleanup-default", "retention.ms": "week", "segment.bytes": "c-segment", "min.insync.replicas": "c-min-isr",
    "max.message.bytes": "size-gates", "delete.retention.ms": "c-tombstone-time", "unclean.leader.election.enable": "unclean",
    "message.timestamp.type": "clocks", "compression.type (tópico)": "c-compression", "num.partitions": "c-partitions",
    "default.replication.factor": "c-replication", "auto.create.topics.enable": "c-auto-create",
    "offsets.topic.replication.factor": "c-offsets-copies", "offsets.retention.minutes": "c-offsets-time", "transaction.state.log.min.isr": "c-txn-isr",
  });
})();
