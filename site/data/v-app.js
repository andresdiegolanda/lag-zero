// The animations of Application Development. Their format is in anim.js.
(() => {
  const { B, L, R, A, X, tray, chain, opts, Q, H, card } = window.AK, D = window.ANIM;
  const PROD = ["productor", "producer"], CONS = ["consumidor", "consumer"], COORD = ["coordinador", "coordinator"], GROUP = ["grupo", "group"], SEND = "send()";

  // The producer
  D["safe-defaults"] = [2,
    ["Un productor tiene dos perillas de seguridad: a cuántas copias espera, y si el broker reconoce un reenvío.", "A producer has two safety dials: how many copies it waits for, and whether the broker recognizes a resend.", { d1: B(80, 80, 220, 60, ["a quién espera", "who it waits for"], "", "acks"), d2: B(340, 80, 220, 60, ["reconoce reenvíos", "recognizes resends"], "", "enable.idempotence") }],
    ["Antes venían pensadas para ir rápido. Desde Kafka 3.0 vienen pensadas para quien no quiere perder ni repetir. ¿Cómo quedaría cada una?", "They used to come set for speed. Since Kafka 3.0 they come set for someone who wants to lose nothing and repeat nothing. How would each one be?", Q("?")],
    ["Las dos en lo más seguro: acks=all y enable.idempotence=true.", "Both at the safest: acks=all and enable.idempotence=true.", { d1: B(80, 80, 220, 60, "all", "ok", "acks"), d2: B(340, 80, 220, 60, "true", "ok", "enable.idempotence"), q: null }],
  ];
  D["idem-retry"] = [3,
    ["El productor le pone un número a cada batch: el 7. El broker lo guarda.", "The producer puts a number on each batch: number 7. The broker stores it.", { ...chain([PROD, "broker"], { y: 30 }), ...tray("r", 130, ["5", "6", "7||hot"]), }],
    ["La respuesta se pierde en la red. El productor no sabe qué pasó y manda el 7 de nuevo.", "The answer is lost in the network. The producer does not know what happened and sends number 7 again.", { a0: A(205, 57, 434, 57, "hot"), z: X(312, 45, ["otra vez el 7", "7 again"], "hot") }],
    ["¿Qué puede hacer el broker con un número que ya tiene? ¿Y qué pasaría si el productor se reinicia y empieza a numerar de nuevo?", "What can the broker do with a number it already has? And what if the producer restarts and starts numbering again?", Q("?", "hot", 208)],
    ["Lo descarta y contesta que está bien. Vale para los reintentos de un productor, partición por partición y mientras dure su sesión.", "It drops it and answers that all is well. That holds for the retries of one producer, partition by partition and while its session lasts.", { r2: R(176, 140, "7", "ok", 48), z: X(312, 45, ["ya lo tengo", "I have it"], "ok"), ...Q(["sin duplicados ni desorden", "no duplicates, no disorder"], "ok", 208) }],
  ];
  D["inflight"] = [2,
    ["El productor manda varios pedidos sin esperar la respuesta de cada uno.", "The producer sends several requests without waiting for the answer of each one.", { p: B(20, 80, 110, 54, PROD), b: B(510, 80, 110, 54, "broker"), ...Object.fromEntries([0, 1, 2].map(i => ["r" + i, R(170 + i * 105, 94, String(3 - i), "hot", 60)])) }],
    ["Falla el 1 y llegan el 2 y el 3. Con idempotencia, el broker nota que falta uno y no los agrega fuera de orden. Pero solo recuerda los últimos batches: los dedos de una mano.", "Number 1 fails, and 2 and 3 arrive. With idempotence the broker notices one is missing and does not append them out of order. But it remembers only the last few batches: the fingers of one hand.", { r2: R(380, 94, "1", "bad", 60), ...Q(["¿cuántos en vuelo, como mucho?", "how many in flight, at most?"]) }],
    ["5, que es también el valor por defecto.", "5, which is also the default.", Q("max.in.flight.requests.per.connection = 5", "ok")],
  ];
  D["idem-conflict"] = [3,
    ["La idempotencia necesita que contesten todas las copias al día: acks=all.", "Idempotence needs all the up to date copies to answer: acks=all.", { d1: B(80, 80, 220, 60, "all", "ok", "acks"), d2: B(340, 80, 220, 60, "true", "ok", "enable.idempotence") }],
    ["Vos escribís acks=1. De la idempotencia no dijiste nada: venía sola.", "You write acks=1. You said nothing about idempotence: it came on its own.", { d1: B(80, 80, 220, 60, "1", "gold", ["acks, lo escribiste vos", "acks, you wrote it"]), d2: B(340, 80, 220, 60, "true", "dim", ["por defecto", "default"]) }],
    ["Las dos cosas no pueden ir juntas. Una la pediste y la otra no. ¿Cuál respetarías? ¿Harías caer la aplicación por eso?", "The two cannot go together. One you asked for and the other you did not. Which would you respect? Would you bring the application down for it?", Q("?")],
    ["Gana lo que escribiste: la idempotencia se apaga, sin error.", "What you wrote wins: idempotence is turned off, with no error.", { d2: B(340, 80, 220, 60, "false", "bad", ["se apagó en silencio", "turned off silently"]), q: null }],
    ["Si la hubieras pedido vos, el productor no arrancaría. Por eso conviene escribirla.", "Had you asked for it, the producer would not start. That is why it is worth writing it.", { d2: B(340, 80, 220, 60, "true", "bad", ["escrita: ConfigException", "written: ConfigException"]) }],
  ];
  const truck = (n, cls = "") => ({ t: L(200, 60, 280, 60, cls), tn: X(340, 50, ["camión: un batch", "truck: one batch"], ""), ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ["c" + i, i < n ? R(212 + i * 53, 77, "r" + (i + 1), "hot", 46) : null])) });
  D["truck"] = [2,
    ["Cada registro es una caja, y cada batch, un camión. Este sale apenas pasa un rato corto, casi vacío.", "Each record is a box, and each batch, a truck. This one leaves after a short while, almost empty.", { ...truck(1), ...H(["espera corta", "short wait"]) }],
    ["Ahora espera un poco más antes de salir. ¿Qué pasa con lo que lleva cada viaje? ¿Y con la primera caja que subió?", "Now it waits a little longer before it leaves. What happens with what each trip carries? And with the first box that got on?", { ...truck(4), ...H(["espera más larga", "longer wait"]), ...Q("?") }],
    ["Lleva más por viaje: más caudal. Y esa primera caja llega más tarde: más latencia. Eso cambia linger.ms.", "It carries more per trip: more throughput. And that first box arrives later: more latency. That is what linger.ms changes.", Q(["más caudal · más latencia", "more throughput · more latency"], "ok")],
  ];
  D["truck-leaves"] = [3,
    ["Si el camión saliera solo cuando está lleno, en una noche tranquila una caja esperaría horas.", "If the truck left only when full, on a quiet night one box would wait for hours.", { ...truck(1), ...H(["solo lleno", "only when full"]) }],
    ["Si saliera solo a una hora fija, un camión lleno esperaría sin motivo.", "If it left only at a fixed time, a full truck would wait for nothing.", { ...truck(5), ...H(["solo a horario", "only on schedule"]) }],
    ["Hacen falta las dos reglas. ¿Cómo las combinarías?", "You need both rules. How would you combine them?", { ...H(["¿cuándo sale?", "when does it leave?"]), ...Q("?") }],
    ["La que se cumpla primero: batch.size o linger.ms. flush() y close() lo hacen salir ya.", "Whichever comes first: batch.size or linger.ms. flush() and close() make it leave now.", { ...H(["lo que pase primero", "whichever comes first"], "ok"), ...Q("batch.size | linger.ms", "ok") }],
  ];
  D["truck-dials"] = [2,
    ["Querés mover más cajas por hora, y no te importa que alguna tarde un poco más.", "You want to move more boxes per hour, and you do not mind if some take a little longer.", { ...truck(2), ...H(["más por viaje", "more per trip"]) }],
    ["Hay dos maneras: que el camión salga más lleno, o que cada caja ocupe menos. ¿Qué ajuste hace cada cosa?", "There are two ways: the truck leaves fuller, or each box takes less room. Which setting does each thing?", { ...truck(5), ...Q("?") }],
    ["linger.ms más alto lo llena; compression.type achica lo que lleva.", "A higher linger.ms fills it; compression.type shrinks what it carries.", Q("linger.ms + compression.type", "ok")],
  ];
  D["compress-path"] = [3,
    ["Comprimir es doblar la ropa antes de viajar. Cuanta más ropa junta, mejor se aprovecha el lugar.", "Compressing is folding clothes before a trip. The more clothes together, the better the space is used.", { ...chain([[PROD[0], PROD[1]], "broker", CONS]), ...H(["¿quién dobla?", "who folds?"]) }],
    ["Abrir y volver a cerrar la valija en el medio del viaje cuesta tiempo.", "Opening and closing the suitcase in the middle of the trip takes time.", { b1: B(240, 80, 160, 54, "broker", "gold") }],
    ["¿Quién necesita de verdad ver lo que hay adentro? ¿Y quién solo tiene que guardarlo?", "Who really needs to see what is inside? And who only has to keep it?", Q("?")],
    ["El productor comprime el batch entero, el broker lo guarda como vino y el consumidor lo abre.", "The producer compresses the whole batch, the broker keeps it as it came and the consumer opens it.", { ...chain([[...PROD, "ok", ["comprime", "compresses"]], ["broker", "broker", "", ["guarda", "stores"]], [...CONS, "ok", ["descomprime", "decompresses"]]]), q: null }],
  ];
  D["full-buffer"] = [3,
    ["send() no manda: deja el registro en un tanque, y otro hilo lo vacía hacia el broker.", "send() does not send: it leaves the record in a tank, and another thread empties it towards the broker.", { ...chain([SEND, [["tanque", "tank", "", "buffer.memory"]][0], "broker"]) }],
    ["El broker está lento. El tanque se llena.", "The broker is slow. The tank fills up.", { ...chain([SEND, ["tanque", "tank", "bad", ["lleno", "full"]], ["broker", "broker", "dim", ["lento", "slow"]]]) }],
    ["Llega otro send(). Tirar el registro sin avisar sería lo peor. ¿Qué puede hacer en su lugar? ¿Para siempre?", "Another send() comes. Throwing the record away without a word would be the worst. What can it do instead? Forever?", { b0: B(20, 80, 160, 54, SEND, "hot"), ...Q("?") }],
    ["Espera a que haya lugar, hasta max.block.ms. Si no lo hay, lanza TimeoutException.", "It waits for room, up to max.block.ms. If there is none, it throws TimeoutException.", { b0: B(20, 80, 160, 54, SEND, "gold", ["bloqueado", "blocked"]), ...Q("max.block.ms → TimeoutException", "ok") }],
  ];
  D["delivery-clock"] = [3,
    ["La vida de un registro: espera en el batch, un viaje, un reintento, otro viaje.", "The life of a record: it waits in the batch, one trip, one retry, another trip.", { w: B(40, 90, 120, 44, ["en el batch", "in the batch"]), v1: B(170, 90, 120, 44, ["viaje 1", "trip 1"], "bad"), p: B(300, 90, 120, 44, ["pausa", "pause"], "dim"), v2: B(430, 90, 120, 44, ["viaje 2", "trip 2"], "ok") }],
    ["Un reloj mide un viaje solo: request.timeout.ms.", "One clock measures a single trip: request.timeout.ms.", { c1: L(168, 84, 124, 56, "gold"), n1: X(230, 72, "request.timeout.ms", "gold") }],
    ["Falta un reloj que diga «hasta acá, con todo incluido». ¿Desde dónde y hasta dónde lo pondrías?", "One clock is missing: “up to here, with everything included”. From where and up to where would you set it?", Q("?")],
    ["Desde que send() vuelve hasta que se sabe el resultado, reintentos incluidos: delivery.timeout.ms, 2 minutos.", "From the return of send() until the outcome is known, retries included: delivery.timeout.ms, 2 minutes.", { c2: L(32, 50, 526, 104, "ok"), ...Q("delivery.timeout.ms", "ok") }],
  ];
  D["send-receipt"] = [2,
    ["Dejás un paquete en el correo. Te dan un talón al instante.", "You leave a parcel at the post office. You get a slip right away.", chain([["tu código", "your code"], ["talón", "slip", "gold", "Future"], ["en camino", "on its way", "dim"]])],
    ["Tener el talón no dice que llegó. ¿Cómo te enterás, sin quedarte parado en el mostrador por cada paquete?", "Having the slip does not say it arrived. How do you find out, without standing at the counter for each parcel?", Q("?")],
    ["Que te avisen: el callback de send(). O preguntás con el talón: get() sobre el Future, que te deja esperando.", "They let you know: the callback of send(). Or you ask with the slip: get() on the Future, which keeps you waiting.", { ...chain([["tu código", "your code"], ["talón", "slip", "gold", "Future"], ["guardado", "stored", "ok"]]), ...Q("callback | get()", "ok") }],
  ];
  D["retry-which"] = [2,
    ["Dos entregas fallan. Una, porque la puerta estaba cerrada un momento. La otra, porque el paquete no pasa por la puerta.", "Two deliveries fail. One, because the door was closed for a moment. The other, because the parcel does not fit through the door.", { a: B(60, 80, 240, 54, ["puerta cerrada", "door closed"], "gold"), b: B(340, 80, 240, 54, ["no pasa por la puerta", "does not fit"], "bad") }],
    ["Hacete la misma pregunta con cada error de la lista: si pruebo igual dentro de un minuto, ¿puede salir bien?", "Ask the same about each error on the list: if I try exactly the same in a minute, can it work?", Q("?")],
    ["Un cambio de líder o un corte de red pasan. Un registro muy grande o que no se puede serializar va a fallar siempre.", "A change of leader or a network cut go away. A record that is too large or cannot be serialized will always fail.", { a: B(60, 80, 240, 54, "NotLeader · Network", "ok", ["se reintenta", "retried"]), b: B(340, 80, 240, 54, "TooLarge · Serialization", "bad", ["no se reintenta", "not retried"]), q: null }],
  ];
  const parts3 = (a, b, c, cls = "hot") => ({ ...Object.fromEntries([0, 1, 2].flatMap(i => [["l" + i, L(330, 14 + i * 66, 290, 46)], ["n" + i, X(320, 42 + i * 66, "P" + i, "", "end")]])), ...Object.fromEntries([a, b, c].flatMap((n, i) => [0, 1, 2, 3, 4, 5].map(k => ["r" + i + k, k < n ? R(340 + k * 45, 24 + i * 66, "·", cls, 40) : null]))) });
  D["sticky"] = [3,
    ["Seis registros sin clave. Ninguna partición es mejor que otra, así que el productor puede elegir.", "Six records with no key. No partition is better than another, so the producer can choose.", { ...parts3(0, 0, 0), p: B(40, 82, 150, 50, PROD, "", ["6 sin clave", "6 with no key"]) }],
    ["Si los reparte uno a cada una, salen tres batches, y los tres a medio llenar.", "If it gives one to each, three batches leave, and all three half empty.", { ...parts3(2, 2, 2, "gold") }],
    ["Un batch lleno rinde mucho más que tres a medias. ¿Cómo repartirías para que salgan llenos?", "One full batch is worth much more than three half empty ones. How would you share them out so that they leave full?", { q: X(115, 190, "?", "big hot") }],
    ["Se queda en una hasta completar el batch, y recién ahí pasa a otra.", "It stays on one until the batch is complete, and only then moves to another.", { ...parts3(6, 0, 0, "ok"), q: X(145, 200, ["después, otra partición", "then, another partition"], "big ok") }],
  ];
  const ANA = n => [["Ana " + n, "Ana " + n]][0];
  D["entity-order"] = [3,
    ["Ana hace tres cosas: compra, paga, cancela. Quien lee las necesita en ese orden.", "Ana does three things: she buys, pays, cancels. The reader needs them in that order.", { ...parts3(0, 0, 0), ...tray("e", 90, [["compra", "buys", "hot"], ["paga", "pays", "hot"], ["cancela", "cancels", "hot"]], { x: 20, W: 240, w: 70 }) }],
    ["Cada una cae en una partición distinta, y entre particiones no hay orden.", "Each one lands in a different partition, and there is no order between partitions.", { le: null, e0: R(340, 24, ANA(1), "bad", 70), e1: R(340, 90, ANA(2), "bad", 70), e2: R(340, 156, ANA(3), "bad", 70) }],
    ["Para que caigan juntas, algo tiene que ser igual en las tres. ¿Qué tienen en común?", "For them to land together, something has to be the same in all three. What do they have in common?", Q("?", "hot", 200)],
    ["El cliente. Si su ID es la clave, van a la misma partición, en orden.", "The customer. If their ID is the key, they go to the same partition, in order.", { e0: R(340, 90, ANA(1), "ok", 70), e1: R(415, 90, ANA(2), "ok", 70), e2: R(490, 90, ANA(3), "ok", 70), q: X(160, 116, ["clave = cliente", "key = customer"], "big ok") }],
  ];

  // The consumer
  const own = (who, n, np) => ({ ...Object.fromEntries([0, 1, 2].map(i => ["p" + i, i < np ? B(400, 20 + i * 62, 130, 44, "P" + i) : null])), ...Object.fromEntries([0, 1, 2].map(i => ["c" + i, i < n ? B(70, 20 + i * 62, 160, 44, ["consumidor " + (i + 1), "consumer " + (i + 1)], who.includes(i) ? "ok" : "dim", who.includes(i) ? "" : ["espera", "waits"]) : null])), ...Object.fromEntries([0, 1, 2].map(i => ["x" + i, i < np ? A(395, 42 + i * 62, 236, 42 + who[i] * 62) : null])) });
  D["one-partition"] = [2,
    ["Un grupo de tres con dos particiones. Cada partición tiene un solo dueño adentro del grupo, así que uno queda mirando.", "A group of three with two partitions. Each partition has a single owner inside the group, so one is left watching.", own([0, 1], 3, 2)],
    ["Hacé la misma cuenta con los números de la pregunta. ¿Y para qué sirve el que sobra?", "Do the same sum with the numbers of the question. And what is the spare one good for?", Q("?", "hot", 205)],
    ["Con una partición, trabaja uno. El otro espera, y toma su lugar si el primero falla.", "With one partition, one works. The other waits, and takes its place if the first one fails.", { ...own([0], 2, 1), q: null }],
  ];
  D["two-groups"] = [3,
    ["La cocina lee los pedidos y va por el 3. Leer no los saca del log.", "The kitchen reads the orders and is at 3. Reading does not take them out of the log.", { ...tray("r", 80, ["0", "1", "2", "3", "4", "5"]), k: X(253, 70, ["cocina", "kitchen"], "hot") }],
    ["Aparece la caja, con otro group.id. Trae su propio señalador.", "The till appears, with another group.id. It brings its own bookmark.", { c: X(94, 146, ["caja", "till"], "gold") }],
    ["¿Le falta algo porque la cocina ya leyó? ¿La cocina pierde algo cuando la caja lee?", "Is anything missing for it because the kitchen already read? Does the kitchen lose anything when the till reads?", Q("?")],
    ["Nada. Cada grupo lee todos los registros, a su ritmo. Repartirse el trabajo pasa adentro de un grupo, no entre grupos.", "Nothing. Each group reads every record, at its own pace. Sharing the work happens inside a group, not between groups.", { c: X(359, 146, ["caja", "till"], "gold"), ...Q(["cada grupo, todo", "each group, everything"], "ok") }],
  ];
  D["reset-when"] = [3,
    ["Un grupo vuelve después de una pausa. Tiene su señalador en el 4, así que sigue en el 4.", "A group comes back after a break. It has its bookmark at 4, so it carries on at 4.", { ...tray("r", 80, ["2", "3", "4", "5", "6"]), k: X(200, 70, ["señalador", "bookmark"], "ok") }],
    ["Este otro nunca confirmó nada: no hay señalador.", "This other one never committed anything: there is no bookmark.", { k: null, ...H(["grupo nuevo, sin señalador", "new group, no bookmark"], "gold") }],
    ["Y este apunta al 1, que la retention ya borró. ¿Quién de los tres necesita que alguien le diga dónde empezar?", "And this one points to 1, which retention already deleted. Which of the three needs someone to say where to start?", { ...H(["señalador en 1, ya borrado", "bookmark at 1, already deleted"], "bad"), ...Q("?") }],
    ["Los dos últimos. auto.offset.reset actúa solo si no hay señalador o si apunta afuera de lo que queda.", "The last two. auto.offset.reset acts only when there is no bookmark or it points outside of what is left.", Q("auto.offset.reset", "ok")],
  ];
  const work = (n, cls, mark) => ({ ...tray("r", 80, ["10", "11", "12", "13"].map((x, i) => x + (i < n ? "|" + x + "|" + cls : ""))), k: X(94 + mark * 53, 70, ["señalador", "bookmark"], "hot") });
  D["commit-first"] = [3,
    ["El consumidor recibe del 10 al 13, y anota enseguida que va por el 14.", "The consumer gets 10 to 13, and notes at once that it is at 14.", work(0, "", 4)],
    ["Empieza a trabajar. Termina dos y se cae.", "It starts working. It finishes two and crashes.", { ...work(2, "ok", 4), ...H(["se cae acá", "crashes here"], "bad") }],
    ["El que lo reemplaza mira el señalador. ¿Desde dónde sigue? ¿Qué pasa con el 12 y el 13?", "Its replacement looks at the bookmark. Where does it carry on from? What happens to 12 and 13?", Q("?")],
    ["Sigue en el 14. El 12 y el 13 no los hace nadie: at-most-once.", "It carries on at 14. Nobody does 12 and 13: at most once.", { r2: R(176, 90, "12", "bad", 48), r3: R(229, 90, "13", "bad", 48), ...Q(["perdidos", "lost"], "bad") }],
  ];
  D["commit-after"] = [3,
    ["El consumidor recibe del 10 al 13. Primero trabaja; anotar, anota al final.", "The consumer gets 10 to 13. It works first; it only notes at the end.", work(0, "", 0)],
    ["Termina los cuatro, y se cae justo antes de anotar.", "It finishes all four, and crashes right before noting it.", { ...work(4, "ok", 0), ...H(["se cae acá", "crashes here"], "bad") }],
    ["El que lo reemplaza mira el señalador, que sigue en el 10. ¿Qué va a hacer?", "Its replacement looks at the bookmark, still at 10. What will it do?", Q("?")],
    ["Los cuatro de nuevo: at-least-once. Por eso el trabajo tiene que aguantar repetirse sin hacer daño.", "All four again: at least once. That is why the work has to stand being repeated with no harm.", { ...work(4, "gold", 0), ...Q(["repetidos", "repeated"], "ok") }],
  ];
  D["commit-modes"] = [3,
    ["Se puede anotar esperando la respuesta, o seguir trabajando sin esperar. Acá sale un commit del 10, sin esperar.", "You can note it and wait for the answer, or carry on without waiting. Here a commit of 10 goes out, without waiting.", { ...tray("r", 80, ["0", "10||hot", "20", "30"], { w: 60 }), a: X(165, 70, "commit 10", "hot") }],
    ["Ese commit se pierde. Mientras tanto sale el del 20, y llega bien.", "That commit is lost. Meanwhile the one of 20 goes out, and it arrives.", { a: X(165, 70, "commit 10", "bad"), b: X(230, 146, "commit 20", "ok") }],
    ["Si ahora se reintentara el del 10, ¿adónde iría a parar el señalador?", "If the one of 10 were retried now, where would the bookmark end up?", Q("?")],
    ["Para atrás. Por eso commitAsync() no reintenta. commitSync() sí: se queda esperando y nada se le adelanta.", "Backwards. That is why commitAsync() does not retry. commitSync() does: it waits, and nothing gets ahead of it.", Q(["async: no reintenta · sync: espera", "async: no retry · sync: waits"], "ok")],
  ];
  D["next-offset"] = [3,
    ["Un señalador va en la página que toca leer, no en la última que leíste.", "A bookmark goes on the page to read next, not on the last one you read.", { ...tray("r", 80, ["0", "1", "2", "3", "4"]) }],
    ["Terminaste el 2 y dejás el señalador en el 2.", "You finished 2 and leave the bookmark on 2.", { ...tray("r", 80, ["0||ok", "1||ok", "2||ok", "3", "4"]), k: X(200, 70, ["señalador", "bookmark"], "gold") }],
    ["Se reinicia. ¿Cuál es el primero que lee? ¿Estaba hecho? Corregilo, y hacé lo mismo con el número de la pregunta.", "It restarts. Which is the first one it reads? Was it done? Correct it, and do the same with the number of the question.", { r2: R(176, 90, "2", "bad", 48), ...Q("?") }],
    ["Se confirma el siguiente. Si terminaste el 41, confirmás 42.", "You commit the next one. If you finished 41, you commit 42.", { r2: R(176, 90, "2", "ok", 48), k: X(253, 70, ["señalador", "bookmark"], "ok"), ...Q("41 + 1 = 42", "ok") }],
  ];
  const beat = (n, cls) => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => ["h" + i, i < n ? R(130 + i * 66, 52, "♥", cls, 40) : null]));
  D["poll-late"] = [3,
    ["Un consumidor da dos señales de vida: el heartbeat, que manda un hilo aparte, y el poll(), que lo hace tu código.", "A consumer gives two signs of life: the heartbeat, sent by a separate thread, and poll(), done by your code.", { ...beat(7, "ok"), n1: X(115, 70, ["heartbeat", "heartbeat"], "", "end"), n2: X(115, 128, "poll()", "", "end"), p0: R(130, 110, "poll", "ok", 50) }],
    ["Tu código está procesando, y tarda. El heartbeat sigue como si nada.", "Your code is processing, and it takes long. The heartbeat goes on as usual.", { w: B(190, 101, 380, 44, ["procesando", "processing"], "gold") }],
    ["Hay un límite para el tiempo entre dos poll(). ¿Cuál de las dos señales delata que está trabado?", "There is a limit for the time between two poll() calls. Which of the two signs gives it away?", { m: L(430, 92, 4, 62, "bad"), mn: X(432, 172, ["límite: 5 min", "limit: 5 min"], "bad"), q: X(200, 190, "?", "big hot") }],
    ["El poll(): pasó max.poll.interval.ms. Sale del grupo, sus particiones van a otro y su commit falla.", "poll(): max.poll.interval.ms went by. It leaves the group, its partitions go to someone else and its commit fails.", { q: X(200, 190, ["fuera del grupo", "out of the group"], "big bad") }],
    ["Se arregla pidiendo menos registros por vez, o con un límite más largo.", "You fix it by asking for fewer records at a time, or with a longer limit.", { q: X(200, 190, "max.poll.records ↓", "big ok") }],
  ];
  D["heartbeat"] = [3,
    ["Cada miembro manda un heartbeat cada tres segundos. El coordinador los escucha.", "Each member sends a heartbeat every three seconds. The coordinator listens.", { ...beat(4, "ok"), c: B(200, 130, 240, 50, COORD) }],
    ["De golpe no llega ninguno más. Puede ser la red, o puede que se haya muerto.", "Suddenly no more arrive. It may be the network, or it may be dead.", { h4: R(394, 52, "×", "bad", 40), h5: R(460, 52, "×", "bad", 40) }],
    ["El coordinador no lo saca al primer silencio. Tiene un plazo, y no es el del poll. ¿Qué mide ese plazo?", "The coordinator does not remove it at the first silence. It has a time limit, and it is not the one of poll. What does that limit measure?", { c: B(200, 130, 240, 50, COORD, "gold", ["¿cuánto espero?", "how long do I wait?"]) }],
    ["Cuánto tiempo sin heartbeats aguanta antes de darlo por muerto: session.timeout.ms, 45 segundos.", "How long it stands with no heartbeats before taking it for dead: session.timeout.ms, 45 seconds.", { c: B(200, 130, 240, 50, COORD, "ok", "session.timeout.ms = 45 s") }],
  ];
  const deal = (o, cls) => ({ c0: B(60, 30, 150, 44, ["consumidor 1", "consumer 1"]), c1: B(60, 88, 150, 44, ["consumidor 2", "consumer 2"]), c2: B(60, 146, 150, 44, ["entra otro", "a new one"], "hot"), ...Object.fromEntries([0, 1, 2, 3].map(i => ["p" + i, R(o[i] < 0 ? 480 : 240 + (i % 2) * 58, o[i] < 0 ? 30 + i * 42 : 39 + o[i] * 58, "P" + i, cls[i], 50)])) });
  D["rebalance-kinds"] = [3,
    ["Dos consumidores tienen dos particiones cada uno. Entra un tercero, y le va a tocar P3.", "Two consumers have two partitions each. A third one joins, and it is going to get P3.", deal([0, 0, 1, 1], ["ok", "ok", "ok", "ok"])],
    ["De una manera, todos sueltan todo, y después se reparte de nuevo. Mientras tanto no lee nadie.", "In one way, everyone lets go of everything, and then it is dealt again. Meanwhile nobody reads.", { ...deal([-1, -1, -1, -1], ["bad", "bad", "bad", "bad"]), ...Q(["todos parados", "everyone stopped"], "bad", 212) }],
    ["Pero la única que cambia de mano es P3. ¿Quién hacía falta que soltara algo?", "But the only one that changes hands is P3. Who really had to let go of anything?", { ...deal([0, 0, 1, 1], ["", "", "", "hot"]), ...Q("?", "hot", 212) }],
    ["Solo quien tenía P3. Los demás siguen leyendo: eso hace CooperativeStickyAssignor.", "Only the one that had P3. The rest keep reading: that is what CooperativeStickyAssignor does.", { ...deal([0, 0, 1, 2], ["ok", "ok", "ok", "ok"]), q: null }],
  ];
  D["static-member"] = [3,
    ["Un consumidor se reinicia por una versión nueva. Se va, y sus particiones pasan a otro.", "A consumer restarts for a new version. It leaves, and its partitions go to another one.", chain([["se va", "leaves", "bad"], ["reparto", "reshuffle", "gold"], ["vuelve", "comes back", "ok"], ["reparto", "reshuffle", "gold"]])],
    ["Vuelve en veinte segundos, pero el coordinador lo toma por uno nuevo, y reparte otra vez.", "It is back in twenty seconds, but the coordinator takes it for a new one, and deals again.", H(["dos repartos por un reinicio", "two reshuffles for one restart"], "bad")],
    ["¿Qué tendría que traer para que lo reconozcan y le guarden el lugar un rato?", "What would it have to bring so that they recognize it and keep its place for a while?", Q("?")],
    ["Un nombre fijo: group.instance.id. Si vuelve dentro del session timeout, recupera sus particiones sin reparto.", "A fixed name: group.instance.id. If it is back within the session timeout, it gets its partitions back with no reshuffle.", { ...chain([["se va", "leaves"], ["le guardan el lugar", "place kept", "ok"], ["vuelve", "comes back", "ok"]]), b3: null, a2: null, ...H("group.instance.id", "ok"), q: null }],
  ];
  D["threads"] = [3,
    ["Un productor es un buzón: muchas manos pueden dejar cartas a la vez.", "A producer is a mailbox: many hands can drop letters at the same time.", { p: B(60, 80, 200, 60, PROD, "", ["un buzón", "a mailbox"]) }],
    ["Un consumidor tiene un señalador y una conversación con el grupo. Es un libro abierto en una página.", "A consumer has a bookmark and a conversation with the group. It is a book open at one page.", { c: B(380, 80, 200, 60, CONS, "", ["un libro abierto", "an open book"]) }],
    ["Dos personas pasan las páginas del mismo libro a la vez. ¿Cuál de los dos se puede compartir?", "Two people turn the pages of the same book at once. Which of the two can be shared?", Q("?")],
    ["El productor, entre todos los hilos. El consumidor, no: desde otro hilo solo se puede llamar a wakeup().", "The producer, among all the threads. The consumer, no: from another thread you can only call wakeup().", { p: B(60, 80, 200, 60, PROD, "ok", ["se comparte", "shared"]), c: B(380, 80, 200, 60, CONS, "bad", ["un solo hilo", "one thread"]), q: null }],
  ];

  // Transactions
  D["txn-start"] = [3,
    ["Un productor transaccional se cayó ayer y dejó una transacción abierta.", "A transactional producer crashed yesterday and left a transaction open.", { ...chain([["ayer", "yesterday", "off"], ["transacción", "transaction", "gold", ["abierta", "open"]]], { y: 40 }) }],
    ["Hoy arranca otro para seguir su trabajo. Nadie sabe todavía que es el mismo.", "Today another one starts, to carry on its work. Nobody knows yet that it is the same one.", { n: B(20, 130, 180, 54, ["hoy", "today"], "hot") }],
    ["Antes de abrir una nueva hay que decir quién es, y que alguien cierre lo que quedó. ¿Con qué lo haría?", "Before opening a new one it has to say who it is, and someone has to close what was left. How would it do that?", Q("?")],
    ["Con un nombre fijo, transactional.id, y una llamada al empezar: initTransactions().", "With a fixed name, transactional.id, and one call at the start: initTransactions().", { b1: B(440, 40, 180, 54, ["transacción", "transaction"], "off", ["cerrada", "closed"]), n: B(20, 130, 180, 54, ["hoy", "today"], "ok", "transactional.id"), ...Q("initTransactions()", "ok") }],
  ];
  const kbox = (o, m, cls) => ({ k: L(180, 40, 280, 130, cls), kn: X(320, 30, ["una transacción", "one transaction"], cls), o: B(200, 58, 240, 42, ["salida", "output"], o), m: B(200, 112, 240, 42, ["señalador de entrada", "input bookmark"], m) });
  D["txn-offsets"] = [3,
    ["Leer, transformar, escribir. La salida ya se escribió, en su transacción.", "Read, transform, write. The output is already written, in its transaction.", { o: B(60, 80, 220, 54, ["salida", "output"], "ok", ["confirmada", "committed"]) }],
    ["El señalador se anota después, aparte. Y en el medio se cae.", "The bookmark is noted afterwards, on its own. And it crashes in between.", { m: B(360, 80, 220, 54, ["señalador", "bookmark"], "bad", ["sin anotar", "not noted"]), ...H(["se cae en el medio", "crashes in between"], "bad") }],
    ["Al volver, lee lo mismo y escribe otra vez. ¿Qué habría que hacer para que las dos cosas valgan juntas?", "When it comes back, it reads the same and writes again. What would it take for both things to count together?", Q("?")],
    ["Meter el señalador en la misma transacción: sendOffsetsToTransaction(). Valen los dos, o ninguno.", "Put the bookmark in the same transaction: sendOffsetsToTransaction(). Both count, or neither.", { ...kbox("ok", "ok", "ok"), h: null, q: X(320, 200, "sendOffsetsToTransaction()", "big ok") }],
  ];
  D["read-committed"] = [3,
    ["Un log con registros de varias transacciones. A se confirmó. X se canceló. N va sin transacción.", "A log with records of several transactions. A was committed. X was cancelled. N goes with no transaction.", tray("r", 80, ["A||ok", "X||bad", "N", "A||ok", "O||gold", "N"], { w: 60 })],
    ["O pertenece a una que sigue abierta: todavía no se sabe cómo termina.", "O belongs to one that is still open: nobody knows yet how it ends.", { on: X(360, 70, ["abierta", "open"], "gold") }],
    ["Un lector que solo quiere lo seguro va avanzando. ¿Qué se saltea? ¿Puede pasar por encima de la O y seguir?", "A reader that wants only what is certain moves forward. What does it skip? Can it go over the O and carry on?", Q("?")],
    ["Saltea la X y se detiene antes de la O: ese límite es el last stable offset. Con read_uncommitted vería todo.", "It skips X and stops before O: that limit is the last stable offset. With read_uncommitted it would see everything.", { r1: R(135, 90, "X", "off", 60), s: L(326, 66, 4, 74, "ok"), ...Q("last stable offset", "ok") }],
  ];
  D["fencing"] = [3,
    ["Un productor se registra con un nombre. El coordinador le da un turno: el 1.", "A producer registers with a name. The coordinator gives it a turn: number 1.", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "", ["turno 1", "turn 1"]), c: B(400, 85, 200, 54, COORD, "", ["vale el turno 1", "turn 1 is valid"]) }],
    ["Se cuelga, y arranca otra con el mismo nombre. Recibe el turno 2.", "It hangs, and another one starts with the same name. It gets turn 2.", { n: B(40, 130, 200, 54, ["instancia nueva", "new instance"], "ok", ["turno 2", "turn 2"]), c: B(400, 85, 200, 54, COORD, "", ["vale el turno 2", "turn 2 is valid"]) }],
    ["La vieja se despierta, como si nada, y quiere escribir con su turno 1. ¿Qué le contestan?", "The old one wakes up, as if nothing had happened, and wants to write with turn 1. What do they answer?", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "hot", ["turno 1", "turn 1"]), x: A(245, 67, 395, 100, "hot"), ...Q("?", "hot", 205) }],
    ["Que ya no vale: ProducerFencedException. Tiene que cerrarse, no insistir.", "That it is no longer valid: ProducerFencedException. It has to close, not insist.", { v: B(40, 40, 200, 54, ["instancia vieja", "old instance"], "off", ["afuera", "fenced"]), x: A(245, 67, 395, 100, "bad"), ...Q("ProducerFencedException", "bad", 205) }],
  ];
  D["txn-limit"] = [2,
    ["Una transacción de Kafka es una caja: lo que está adentro vale todo junto, o no vale nada.", "A Kafka transaction is a box: what is inside counts all together, or not at all.", kbox("ok", "ok", "")],
    ["Se cancela, y lo de adentro no cuenta. Pero la aplicación también tocó algo que no es Kafka. ¿Eso vuelve atrás?", "It is cancelled, and what is inside does not count. But the application also touched something that is not Kafka. Does that go back?", { ...kbox("off", "off", "bad"), e: B(500, 80, 120, 50, "?", "hot", ["afuera", "outside"]) }],
    ["No. Una llamada REST, un email o una base quedan afuera, y al reintentar se repiten.", "No. A REST call, an email or a database stay outside, and a retry repeats them.", { e: B(500, 80, 120, 50, "REST", "bad", ["ya salió", "already sent"]) }],
  ];
  D["txn-order"] = [3,
    ["Ordenalas con dos preguntas. Las piezas son estas, mezcladas.", "Put them in order with two questions. These are the pieces, shuffled.", { s0: B(20, 90, 112, 46, "commit"), s1: B(142, 90, 112, 46, "send()"), s2: B(264, 90, 112, 46, "init"), s3: B(386, 90, 112, 46, ["señaladores", "offsets"]), s4: B(508, 90, 112, 46, "begin") }],
    ["¿Cuál se hace una sola vez, al arrancar, y cuáles en cada vuelta?", "Which one is done only once, at the start, and which ones on each round?", Q(["¿una vez o siempre?", "once or always?"])],
    ["Lo que entra en la caja, ¿puede entrar después de cerrarla?", "What goes in the box, can it go in after it is closed?", Q(["¿antes o después de cerrar?", "before or after closing?"])],
    ["init una vez. Después, en cada vuelta: begin, send, los offsets de entrada y commit.", "init once. Then, on each round: begin, send, the input offsets and commit.", { s2: B(20, 90, 112, 46, "1. init", "gold"), s4: B(142, 90, 112, 46, "2. begin", "ok"), s1: B(264, 90, 112, 46, "3. send()", "ok"), s3: B(386, 90, 112, 46, "4. offsets", "ok"), s0: B(508, 90, 112, 46, "5. commit", "ok"), q: null }],
  ];

  // Schemas
  D["schema-id"] = [2,
    ["Para leer un registro hay que saber qué campos tiene. Se puede mandar el plano completo con cada uno: pesa más que el dato.", "To read a record you have to know its fields. You can send the full plan with each one: it weighs more than the data.", { ...tray("r", 80, [["plano completo", "full plan", "bad"], ["dato", "data", "ok"]], { w: 200 }) }],
    ["El plano ya está guardado en un schema registry, que se puede consultar. ¿Qué es lo mínimo que hay que mandar para encontrarlo?", "The plan is already kept in a schema registry, which can be asked. What is the least you have to send to find it?", { g: B(400, 140, 200, 46, ["schema registry", "schema registry"], "gold"), q: X(200, 165, "?", "big hot") }],
    ["Su número. Van un byte mágico, el ID del schema y el dato en Avro.", "Its number. A magic byte, the schema ID and the data in Avro.", { r0: null, r1: null, ...tray("s", 80, [["mágico", "magic", ""], ["ID 42", "ID 42", "gold"], ["dato", "data", "ok"]], { w: 110 }), lr: null, q: X(200, 165, "0 · 42 · Avro", "big ok") }],
  ];
  D["backward-field"] = [3,
    ["El lector nuevo espera tres campos. Llega un registro viejo, que tiene dos.", "The new reader expects three fields. An old record comes, with two.", { ...tray("o", 30, [["id", "id", "ok"], ["monto", "amount", "ok"]], { w: 110, x: 200, W: 380 }), ...tray("n", 120, [["id", "id", ""], ["monto", "amount", ""], ["moneda", "currency", "hot"]], { w: 110, x: 200, W: 380 }), t1: X(185, 58, ["registro viejo", "old record"], "", "end"), t2: X(185, 148, ["lector nuevo", "new reader"], "", "end") }],
    ["Falta la moneda. Si el schema nuevo dice «si no viene, poné EUR», se puede leer.", "The currency is missing. If the new schema says “if it is not there, put EUR”, it can be read.", { o2: R(440, 40, "= EUR", "gold", 110) }],
    ["¿Y si no dice nada? Con BACKWARD, el schema nuevo tiene que poder leer lo viejo. Probá cada cambio de la lista con esa regla.", "And if it says nothing? With BACKWARD, the new schema has to be able to read the old data. Test each change on the list with that rule.", { o2: R(440, 40, "?", "bad", 110) }],
    ["Agregar un campo sin valor por defecto se rechaza: no hay con qué llenarlo.", "Adding a field with no default is rejected: there is nothing to fill it with.", Q(["sin valor por defecto: rechazado", "no default: rejected"], "bad", 200)],
    ["Borrar un campo se acepta: el lector nuevo no lo mira.", "Deleting a field is accepted: the new reader does not look at it.", Q(["borrar un campo: aceptado", "delete a field: accepted"], "ok", 200)],
  ];
  D["who-first"] = [3,
    ["BACKWARD promete una sola cosa: con el schema nuevo se pueden leer datos viejos.", "BACKWARD promises one thing only: with the new schema you can read old data.", { ...chain([["datos viejos", "old data"], ["lector nuevo", "new reader", "ok"]], { y: 40 }) }],
    ["De datos nuevos con un lector viejo no dice nada.", "About new data with an old reader it says nothing.", { d2: B(20, 130, 180, 54, ["datos nuevos", "new data"], "hot"), r2: B(440, 130, 180, 54, ["lector viejo", "old reader"], "bad"), x2: A(205, 157, 434, 157, "bad") }],
    ["Tenés que actualizar de a uno. Si cambiás primero a quien escribe, ¿qué par aparece? ¿Y si cambiás primero a quien lee?", "You have to upgrade one at a time. If you change the writer first, which pair appears? And if you change the reader first?", Q("?", "hot", 210)],
    ["Primero quienes leen: queda siempre el par que está prometido. Con FORWARD es al revés.", "The readers first: the pair that is left is always the promised one. With FORWARD it is the other way round.", { d2: null, r2: null, x2: null, ...Q(["BACKWARD: primero consumidores", "BACKWARD: consumers first"], "ok") }],
  ];
  D["subject-name"] = [2,
    ["Un registro tiene dos partes que pueden llevar schema: la clave y el valor. Cada una se guarda con su propio nombre.", "A record has two parts that can have a schema: the key and the value. Each one is kept under its own name.", { ...tray("r", 80, [["clave", "key", "gold"], ["valor", "value", "hot"]], { w: 200 }), ...H(["tópico: sales", "topic: sales"]) }],
    ["La clave de sales se guarda como sales-key: primero el tópico, después la parte. Seguí la misma regla para la pregunta.", "The key of sales is kept as sales-key: first the topic, then the part. Follow the same rule for the question.", { z: X(170, 150, "sales-key", "gold"), ...Q("?") }],
    ["orders-value. Es la estrategia TopicNameStrategy: un tipo de registro por tópico.", "orders-value. That is TopicNameStrategy: one type of record per topic.", { ...H(["tópico: orders", "topic: orders"]), z: X(375, 150, "orders-value", "ok"), q: null }],
  ];
  D["record-name"] = [2,
    ["Un cajón por tópico. Adentro caen el schema de «pedido creado» y el de «pedido pagado», y se comparan entre sí como si fueran versiones.", "One drawer per topic. The schemas of “order created” and “order paid” fall in it, and are compared as if they were versions.", { l: L(200, 60, 240, 90, "bad"), n: X(320, 50, "orders-value", "bad"), a: R(215, 75, ["creado", "created"], "hot", 210), b: R(215, 112, ["pagado", "paid"], "gold", 210) }],
    ["Cada tipo tendría que evolucionar por su cuenta. ¿Qué tendría que decir la etiqueta del cajón?", "Each type should evolve on its own. What would the label of the drawer have to say?", Q("?")],
    ["El nombre del registro: RecordNameStrategy, o TopicRecordNameStrategy, que suma el tópico.", "The name of the record: RecordNameStrategy, or TopicRecordNameStrategy, which adds the topic.", { l: L(60, 60, 240, 60, "ok"), n: X(180, 50, ["PedidoCreado", "OrderCreated"], "ok"), a: R(75, 77, ["creado", "created"], "hot", 210), l2: L(340, 60, 240, 60, "ok"), n2: X(460, 50, ["PedidoPagado", "OrderPaid"], "ok"), b: R(355, 77, ["pagado", "paid"], "gold", 210), q: null }],
  ];

  // Tools and the loop
  D["who-creates"] = [2,
    ["Tres clientes de Java, cada uno con su trabajo: uno escribe, otro lee, y el tercero no toca registros.", "Three Java clients, each with its job: one writes, another reads, and the third does not touch records.", opts(["KafkaProducer", "KafkaConsumer", "Admin"])],
    ["Crear un tópico, cambiar una configuración, borrar un grupo: ¿a quién se lo pedirías?", "Creating a topic, changing a setting, deleting a group: whom would you ask?", Q("?")],
    ["A Admin: createTopics(). Cada tópico tiene su propio resultado.", "Admin: createTopics(). Each topic has its own result.", { ...opts(["KafkaProducer", "KafkaConsumer", "Admin"], 2), ...Q("Admin.createTopics()", "ok") }],
  ];
  D["rewind"] = [3,
    ["El grupo va por el 5 y tiene que empezar de nuevo.", "The group is at 5 and has to start again.", { ...tray("r", 80, ["0", "1", "2", "3", "4", "5", "6"]), k: X(359, 70, ["señalador", "bookmark"], "hot") }],
    ["Ponés auto.offset.reset=earliest y reiniciás. Pero señalador hay, así que nadie mira ese valor: sigue en el 5.", "You set auto.offset.reset=earliest and restart. But there is a bookmark, so nobody looks at that value: it stays at 5.", H("auto.offset.reset = earliest", "dim")],
    ["Entonces hay que mover el señalador. ¿Lo moverías mientras el grupo está leyendo y anotando?", "So the bookmark has to be moved. Would you move it while the group is reading and noting?", Q("?")],
    ["No: primero se detiene el grupo. Después, kafka-consumer-groups.sh con --reset-offsets --to-earliest --execute.", "No: first the group stops. Then, kafka-consumer-groups.sh with --reset-offsets --to-earliest --execute.", { k: X(94, 70, ["señalador", "bookmark"], "ok"), h: null, ...Q("--reset-offsets --to-earliest --execute", "ok") }],
  ];
  D["new-protocol"] = [3,
    ["En el protocolo clásico, un miembro del grupo hace el reparto y los demás esperan.", "In the classic protocol, one member of the group does the dealing and the rest wait.", { c0: B(40, 30, 170, 46, ["miembro que reparte", "dealing member"], "gold"), c1: B(40, 90, 170, 46, ["espera", "waits"], "dim"), c2: B(40, 150, 170, 46, ["espera", "waits"], "dim"), b: B(420, 85, 180, 56, "broker", "", COORD) }],
    ["Si ese miembro es lento o se va, todos lo sufren.", "If that member is slow or leaves, everyone suffers.", { c0: B(40, 30, 170, 46, ["miembro que reparte", "dealing member"], "bad") }],
    ["¿Y si las cuentas las hiciera alguien que está siempre, y que ya conoce a todos?", "What if the sums were done by someone who is always there, and already knows everyone?", Q("?", "hot", 212)],
    ["El coordinador, en el broker. Reparte de a poco, sin parar al grupo: group.protocol=consumer.", "The coordinator, on the broker. It deals little by little, without stopping the group: group.protocol=consumer.", { b: B(420, 85, 180, 56, "broker", "ok", ["reparte él", "it deals"]), c0: B(40, 30, 170, 46, ["lee", "reads"], "ok"), c1: B(40, 90, 170, 46, ["lee", "reads"], "ok"), c2: B(40, 150, 170, 46, ["lee", "reads"], "ok"), q: null }],
  ];
  D["pause"] = [3,
    ["El consumidor lee P0 y P1. El destino de P1 se tapó, y no quiere más de ahí por un rato.", "The consumer reads P0 and P1. The destination of P1 got clogged, and it wants no more from there for a while.", { c: B(60, 85, 170, 54, CONS), p0: B(420, 40, 160, 46, "P0", "ok"), p1: B(420, 140, 160, 46, "P1", "bad"), x0: A(415, 63, 236, 100), x1: A(415, 163, 236, 124) }],
    ["Si deja de llamar a poll(), a los cinco minutos lo sacan del grupo.", "If it stops calling poll(), after five minutes it is taken out of the group.", { c: B(60, 85, 170, 54, CONS, "bad", ["sin poll()", "no poll()"]) }],
    ["Necesita dos cosas a la vez: seguir dando señales, y no recibir de P1. ¿Cómo?", "It needs two things at once: to keep giving signs of life, and to get nothing from P1. How?", { c: B(60, 85, 170, 54, CONS, "hot"), ...Q("?", "hot", 212) }],
    ["pause() sobre P1, y seguir con poll(). Con resume() vuelve a recibir.", "pause() on P1, and keep calling poll(). With resume() it gets records again.", { c: B(60, 85, 170, 54, CONS, "ok", ["sigue el poll()", "poll() goes on"]), x1: null, p1: B(420, 140, 160, 46, "P1", "gold", "pause()"), q: null }],
  ];

  // The flashcards. pic: what the setting controls. Then, candidates around the value.
  const io = (a, b, c) => chain([a, b, c], { y: 22, h: 48 });
  D["c-retries"] = card(io([...PROD], ["falla", "fails", "bad"], ["otra vez", "again", "gold"]), ["0", "3", "100", "2147483647"], 3,
    ["Cuántas veces puede insistir el productor con un batch que falla.", "How many times the producer may insist with a batch that fails."],
    ["El límite de verdad lo pone un reloj, delivery.timeout.ms. Entonces este número no tiene por qué frenar nada.", "The real limit is a clock, delivery.timeout.ms. So this number does not have to stop anything."],
    ["El entero más grande que entra: en la práctica, sin límite.", "The largest integer that fits: in practice, no limit."]);
  D["c-delivery"] = card(io([SEND, SEND], ["reintentos", "retries", "gold"], ["resultado", "outcome", "ok"]), ["5 s", "30 s", "2 min", "1 h"], 2,
    ["Todo el tiempo que tiene un registro, desde send() hasta el resultado.", "All the time a record has, from send() to the outcome."],
    ["Tiene que alcanzar para un cambio de líder y varios intentos de 30 segundos, sin dejar esperando una hora.", "It has to be enough for a change of leader and several attempts of 30 seconds, without waiting for an hour."],
    ["120000 ms, dos minutos.", "120000 ms, two minutes."]);
  D["c-linger"] = card(io([...PROD], ["batch", "batch", "gold", ["¿cuánto espera?", "how long?"]], ["broker", "broker"]), ["0 ms", "5 ms", "100 ms", "1 s"], 1,
    ["Cuánto espera un batch a que se sumen más registros antes de salir.", "How long a batch waits for more records before it leaves."],
    ["Hasta Kafka 3 no esperaba nada. En Kafka 4 se vio que una espera que nadie nota llena mejor los batches.", "Up to Kafka 3 it did not wait at all. In Kafka 4 a wait that nobody notices was found to fill the batches better."],
    ["5 ms.", "5 ms."]);
  D["c-batch"] = card(io([...PROD], ["batch", "batch", "gold", ["¿cuánto entra?", "how much fits?"]], ["broker", "broker"]), ["1 KB", "16 KB", "1 MB", "32 MB"], 1,
    ["Cuánto entra en el batch de una partición antes de salir por lleno.", "How much fits in the batch of one partition before it leaves because it is full."],
    ["Entran decenas de registros chicos. Está muy lejos del tope de un pedido, que es de 1 MB.", "Dozens of small records fit. It is far from the limit of a request, which is 1 MB."],
    ["16384 bytes: 16 KB.", "16384 bytes: 16 KB."]);
  D["c-inflight"] = [2,
    ["Cuántos pedidos puede tener el productor en camino, sin respuesta, por conexión.", "How many requests the producer may have on their way, with no answer, per connection.", D["inflight"][1][2]],
    ["Con idempotencia, el broker recuerda los últimos batches de cada productor, y no son muchos. Contá los dedos de una mano.", "With idempotence, the broker remembers the last batches of each producer, and they are not many. Count the fingers of one hand.", Q("?")],
    ["5.", "5.", Q("5", "ok")],
  ];
  D["c-compression-p"] = card(io([...PROD], ["batch", "batch", "gold", ["¿comprimido?", "compressed?"]], ["broker", "broker"]), ["none", "gzip", "lz4", "zstd"], 0,
    ["Con qué comprime el productor sus batches.", "What the producer compresses its batches with."],
    ["Comprimir gasta procesador, y no todos los datos se achican. Un valor por defecto prudente no decide eso por vos.", "Compressing uses processor time, and not all data gets smaller. A careful default does not decide that for you."],
    ["none: no comprime, hasta que lo pidas.", "none: it does not compress until you ask."]);
  D["c-buffer"] = card(io([SEND, SEND], ["tanque", "tank", "gold", ["¿cuánto entra?", "how much fits?"]], ["broker", "broker"]), ["16 KB", "1 MB", "32 MB", "1 GB"], 2,
    ["El tanque donde esperan todos los batches de un productor.", "The tank where all the batches of a producer wait."],
    ["Tiene que guardar batches de 16 KB de muchas particiones, sin comerse la memoria de la aplicación.", "It has to hold batches of 16 KB of many partitions, without eating the memory of the application."],
    ["33554432 bytes: 32 MB.", "33554432 bytes: 32 MB."]);
  D["c-block"] = card(io([SEND, SEND, "gold", ["bloqueado", "blocked"]], ["tanque", "tank", "bad", ["lleno", "full"]], ["broker", "broker"]), ["1 s", "10 s", "1 min", "10 min"], 2,
    ["Cuánto puede quedarse esperando send() cuando no hay lugar en el tanque.", "How long send() may wait when there is no room in the tank."],
    ["La mitad de lo que tiene un registro para entregarse, que son dos minutos.", "Half of what a record has to be delivered, which is two minutes."],
    ["60000 ms, un minuto.", "60000 ms, one minute."]);
  D["c-request"] = card(io([...PROD], ["un pedido", "one request", "gold", ["¿cuánto pesa?", "how heavy?"]], ["broker", "broker"]), ["16 KB", "1 MB", "10 MB", "32 MB"], 1,
    ["Lo más grande que el productor acepta mandar en un pedido.", "The largest thing the producer agrees to send in one request."],
    ["Del otro lado, el tópico acepta batches de alrededor de lo mismo. No tendría sentido mandar algo mucho más grande.", "On the other side, the topic accepts batches of about the same size. It would make no sense to send something much larger."],
    ["1048576 bytes: 1 MB justo.", "1048576 bytes: 1 MB exactly."]);
  D["c-txn-time"] = card(io(["begin", "begin"], ["abierta", "open", "gold", ["¿cuánto?", "how long?"]], ["cancelada", "aborted", "bad"]), ["10 s", "1 min", "15 min", "1 h"], 1,
    ["Cuánto puede quedar abierta una transacción antes de que el coordinador la cancele.", "How long a transaction may stay open before the coordinator cancels it."],
    ["Mientras está abierta, los lectores de read_committed esperan detrás. Conviene que sea corta, pero no tanto que corte un batch normal.", "While it is open, read_committed readers wait behind it. It should be short, but not so short that it cuts a normal batch."],
    ["60000 ms, un minuto.", "60000 ms, one minute."]);
  D["c-autocommit"] = card(io(["poll()", "poll()"], ["procesar", "process"], ["anotar", "note it", "gold", ["¿solo?", "by itself?"]]), ["true", "false"], 0,
    ["Si el consumidor anota por dónde va sin que se lo pidas.", "Whether the consumer notes how far it is without being asked."],
    ["El valor por defecto está pensado para que un primer ejemplo funcione sin saber qué es un commit.", "The default is meant for a first example to work without knowing what a commit is."],
    ["true. Para controlar cuándo se anota, se apaga.", "true. To control when it is noted, you turn it off."]);
  D["c-autocommit-ms"] = card(io(["poll()", "poll()"], ["poll()", "poll()"], ["anota", "notes it", "gold", ["¿cada cuánto?", "how often?"]]), ["100 ms", "5 s", "1 min", "5 min"], 1,
    ["Cada cuánto anota el consumidor, si anota solo.", "How often the consumer notes its place, when it does so by itself."],
    ["Lo que se repite después de una caída es, como mucho, lo de ese rato. Muy seguido carga al coordinador; muy de vez en cuando repite mucho.", "What is repeated after a crash is, at most, what fits in that time. Too often loads the coordinator; too rarely repeats a lot."],
    ["5000 ms, cinco segundos.", "5000 ms, five seconds."]);
  D["c-poll-records"] = card(io(["broker", "broker"], ["poll()", "poll()", "gold", ["¿cuántos?", "how many?"]], ["procesar", "process"]), ["1", "50", "500", "10000"], 2,
    ["Cuántos registros devuelve, como mucho, un poll().", "How many records one poll() returns, at most."],
    ["Tenés cinco minutos para procesarlos. Con este número, a medio segundo cada uno, estás justo en el borde.", "You have five minutes to process them. With this number, at half a second each, you are right on the edge."],
    ["500.", "500."]);
  D["c-poll-interval"] = card(io(["poll()", "poll()"], ["procesar", "process", "gold", ["¿cuánto?", "how long?"]], ["poll()", "poll()"]), ["45 s", "1 min", "5 min", "1 h"], 2,
    ["Cuánto puede pasar entre dos poll() antes de que el grupo lo saque.", "How long may pass between two poll() calls before the group removes it."],
    ["Es para el trabajo, no para el heartbeat: mucho más que los 45 segundos de la sesión, pero no tanto que una partición quede trabada una hora.", "It is for the work, not for the heartbeat: much more than the 45 seconds of the session, but not so much that a partition is stuck for an hour."],
    ["300000 ms, cinco minutos.", "300000 ms, five minutes."]);
  D["c-session"] = card(io([...CONS], ["silencio", "silence", "gold", ["¿cuánto?", "how long?"]], [...COORD]), ["3 s", "10 s", "45 s", "5 min"], 2,
    ["Cuánto silencio aguanta el coordinador antes de dar a un miembro por muerto.", "How much silence the coordinator stands before taking a member for dead."],
    ["Hay un heartbeat cada 3 segundos, y quiere escuchar unos quince silencios seguidos antes de decidir.", "There is a heartbeat every 3 seconds, and it wants to hear about fifteen silences in a row before it decides."],
    ["45000 ms: 45 segundos.", "45000 ms: 45 seconds."]);
  D["c-heartbeat"] = card(io([...CONS], ["♥", "♥", "gold", ["¿cada cuánto?", "how often?"]], [...COORD]), ["100 ms", "3 s", "30 s", "1 min"], 1,
    ["Cada cuánto manda un heartbeat un miembro del grupo.", "How often a member of the group sends a heartbeat."],
    ["Tiene que entrar muchas veces en los 45 segundos de la sesión, para que perder uno o dos no importe.", "It has to fit many times in the 45 seconds of the session, so that losing one or two does not matter."],
    ["3000 ms: 3 segundos.", "3000 ms: 3 seconds."]);
  D["c-fetch-min"] = card(io([...CONS], ["pide", "asks", "", ["¿cuánto junta?", "how much?"]], ["broker", "broker", "gold"]), ["1", "1024", "65536", "1048576"], 0,
    ["Cuántos bytes tiene que juntar el broker antes de contestarle a un consumidor.", "How many bytes the broker has to gather before it answers a consumer."],
    ["El valor por defecto prefiere que un registro llegue enseguida, aunque venga solo.", "The default prefers a record to arrive at once, even on its own."],
    ["1 byte: contesta apenas tiene algo.", "1 byte: it answers as soon as it has anything."]);
  D["c-fetch-wait"] = card(io([...CONS], ["espera", "waits", "gold", ["¿hasta cuándo?", "until when?"]], ["broker", "broker", "", ["sin datos", "no data"]]), ["10 ms", "500 ms", "5 s", "30 s"], 1,
    ["El broker no tiene nada nuevo. En vez de contestar «nada», espera un rato por si llega algo.", "The broker has nothing new. Instead of answering “nothing”, it waits a while in case something comes."],
    ["Es menos de lo que alguien nota, y evita preguntas a cada instante.", "It is less than a person notices, and it saves asking all the time."],
    ["500 ms: medio segundo.", "500 ms: half a second."]);
  D["c-isolation"] = [2,
    ["Un log con registros confirmados, cancelados y otros de una transacción abierta.", "A log with committed records, cancelled ones and others of an open transaction.", D["read-committed"][1][2]],
    ["Casi todos los tópicos no usan transacciones. ¿Qué ve un consumidor que no pidió nada especial?", "Most topics use no transactions. What does a consumer see if it asked for nothing special?", { ...opts(["read_committed", "read_uncommitted"], -1, 145) }],
    ["Todo: read_uncommitted. Para no ver lo cancelado hay que pedirlo.", "Everything: read_uncommitted. To hide what was cancelled you have to ask.", opts(["read_committed", "read_uncommitted"], 1, 145)],
  ];
  D["c-protocol"] = [2,
    ["Hay dos maneras de repartir las particiones de un grupo: una que calcula un miembro, y otra, más nueva, que calcula el broker.", "There are two ways to deal the partitions of a group: one that a member works out, and a newer one that the broker works out.", D["new-protocol"][1][2]],
    ["Un grupo que se actualiza no tendría que cambiar de protocolo sin pedirlo. ¿Cuál queda por defecto?", "A group that is upgraded should not change its protocol without asking. Which one stays as the default?", Q("classic | consumer", "hot", 212)],
    ["classic. El nuevo se pide con group.protocol=consumer.", "classic. You ask for the new one with group.protocol=consumer.", Q("classic", "ok", 212)],
  ];
  D["c-assignors"] = [2,
    ["Dos repartidores. Uno reparte por rangos, y suelta todo cada vez. El otro conserva lo que puede y mueve solo lo necesario.", "Two dealers. One deals by ranges, and lets go of everything each time. The other keeps what it can and moves only what it must.", opts([["por rangos", "by ranges"], ["conserva", "keeps"]])],
    ["Una lista con los dos deja que un grupo siga como estaba, y que pase al otro con un solo reinicio. ¿Cuál va primero?", "A list with both lets a group stay as it was, and move to the other with a single restart. Which goes first?", Q("?")],
    ["RangeAssignor y después CooperativeStickyAssignor.", "RangeAssignor and then CooperativeStickyAssignor.", { ...opts(["RangeAssignor", "CooperativeStickyAssignor"], 0), q: null }],
  ];
  Object.assign(window.CARD_ANIM, {
    "acks": "safe-defaults", "enable.idempotence": "safe-defaults", "retries": "c-retries", "delivery.timeout.ms": "c-delivery", "linger.ms": "c-linger", "batch.size": "c-batch",
    "max.in.flight.requests.per.connection": "c-inflight", "compression.type (productor)": "c-compression-p", "buffer.memory": "c-buffer", "max.block.ms": "c-block", "max.request.size": "c-request",
    "transaction.timeout.ms": "c-txn-time", "auto.offset.reset": "new-group", "enable.auto.commit": "c-autocommit", "auto.commit.interval.ms": "c-autocommit-ms", "max.poll.records": "c-poll-records",
    "max.poll.interval.ms": "c-poll-interval", "session.timeout.ms": "c-session", "heartbeat.interval.ms": "c-heartbeat", "fetch.min.bytes": "c-fetch-min", "fetch.max.wait.ms": "c-fetch-wait",
    "isolation.level": "c-isolation", "group.protocol": "c-protocol", "partition.assignment.strategy": "c-assignors",
  });
})();
