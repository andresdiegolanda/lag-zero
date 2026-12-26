// The animations that only the exam forms, the cases and the vocabulary use, and which animation each of them shows.
// The format of an animation is in anim.js.
(() => {
  const { B, L, R, A, X, tray, chain, opts, Q, H } = window.AK, D = window.ANIM;
  const PROD = ["productor", "producer"], CONS = ["consumidor", "consumer"], BANK = ["banco", "bank"], SALE = ["venta", "sale"], TEST = ["tu test", "your test"];

  D["key-bytes"] = [2,
    ["Para elegir la partición, el productor no mira la palabra Ana: mira los bytes en que se convirtió.", "To choose the partition, the producer does not look at the word Ana: it looks at the bytes it was turned into.", chain([["Ana", "Ana"], ["bytes", "bytes", "gold", "41 6E 61"], ["partición", "partition", "ok", "P2"]])],
    ["Cambia el serializer, y ahora le pone un prefijo adelante. La clave sigue siendo Ana. ¿Los bytes también?", "The serializer changes, and now it puts a prefix in front. The key is still Ana. Are the bytes the same?", chain([["Ana", "Ana"], ["bytes", "bytes", "hot", "00 07 41 6E 61"], ["partición", "partition", "hot", "?"]])],
    ["No: otros bytes, otra cuenta y quizás otra partición. Lo nuevo de Ana puede no caer junto a lo viejo.", "No: other bytes, another sum and maybe another partition. What is new about Ana may not land next to what is old.", { b2: B(460, 80, 160, 54, ["partición", "partition"], "bad", "P0") }],
  ];
  D["all-isr"] = [3,
    ["El mínimo de copias al día es dos. Es un control en la puerta: ¿hay por lo menos dos?", "The minimum of up to date copies is two. It is a check at the door: are there at least two?", { ...opts([["líder", "leader", "ok"], ["follower 1", "follower 1", "ok"], ["follower 2", "follower 2", "ok"]], -1, 75, 50), ...H(["mínimo: 2", "minimum: 2"]) }],
    ["Hay tres, así que la escritura entra.", "There are three, so the write gets in.", H(["mínimo: 2 · al día: 3", "minimum: 2 · up to date: 3"], "ok")],
    ["Ya adentro, all quiere decir todas. ¿Todas las que pide el mínimo, o todas las que hoy están al día?", "Once inside, all means all. All that the minimum asks for, or all that are up to date today?", Q("?")],
    ["Las que están al día: con tres, contestan tres. Si una se atrasa y quedan dos, contestan esas dos.", "Those that are up to date: with three, three answer. If one falls behind and two are left, those two answer.", { ...opts([["líder", "leader", "ok", ["contesta", "answers"]], ["follower 1", "follower 1", "ok", ["contesta", "answers"]], ["follower 2", "follower 2", "ok", ["contesta", "answers"]]], -1, 75, 50), q: null }],
  ];
  D["two-roles"] = [2,
    ["Dos trabajos distintos. Uno administra: qué brokers hay, quién lidera qué. El otro guarda y entrega los datos de una partición.", "Two different jobs. One administers: which brokers there are, who leads what. The other stores and serves the data of a partition.", { a: B(60, 75, 240, 60, ["administra", "administers"], "gold", ["nodo 1", "node 1"]), b: B(340, 75, 240, 60, ["guarda los datos", "stores the data"], "ok", ["nodo 2", "node 2"]) }],
    ["El nodo 1 se va, y toma su lugar el 3. El 2 sigue como si nada. ¿Qué trabajo cambió de manos?", "Node 1 leaves, and number 3 takes its place. Number 2 goes on as usual. Which job changed hands?", { a: B(60, 75, 240, 60, ["administra", "administers"], "hot", ["nodo 3", "node 3"]), ...Q("?") }],
    ["Solo el del controlador, los metadatos. El líder de la partición no se movió: son dos elecciones distintas.", "Only the controller's, the metadata. The leader of the partition did not move: they are two different elections.", { a: B(60, 75, 240, 60, ["controlador", "controller"], "hot", ["cambió", "changed"]), b: B(340, 75, 240, 60, ["líder de la partición", "partition leader"], "ok", ["sigue igual", "the same"]), q: null }],
  ];
  D["offset-stays"] = [2,
    ["Una calle con casas numeradas: 3, 4, 5, 6. Demuelen la 4 y la 5.", "A street with numbered houses: 3, 4, 5, 6. They knock down 4 and 5.", tray("r", 80, ["3", "4||off", "5||off", "6||hot"], { w: 80 })],
    ["En la 6 vive alguien que recibe cartas. ¿Le cambiarías el número porque quedó un baldío al lado?", "In number 6 lives someone who gets letters. Would you change the number because there is an empty lot next door?", Q("?")],
    ["No. La compaction borra registros y deja huecos: los que quedan conservan su offset.", "No. Compaction removes records and leaves holes: those that stay keep their offset.", { r1: null, r2: null, r3: R(325, 90, "6", "ok", 80), ...Q(["huecos, no números nuevos", "holes, not new numbers"], "ok") }],
  ];
  D["business-id"] = [2,
    ["La venta E77 se copia de un tópico a otro. Allá recibe otro offset, porque es otro log.", "Sale E77 is copied from one topic to another. There it gets another offset, because it is another log.", { ...tray("a", 30, [["12", "12"], ["13", "13", "hot"], ["14", "14"]], { w: 80 }), ...tray("b", 125, [["840", "840"], ["841", "841", "hot"]], { w: 80 }), x: A(190, 80, 190, 120) }],
    ["Dos equipos quieren hablar de la misma venta. Uno dice «la 13», el otro «la 841». ¿Qué número tendría que viajar con ella?", "Two teams want to talk about the same sale. One says “number 13”, the other “number 841”. Which number should travel with it?", { q: X(470, 110, "?", "big hot") }],
    ["El suyo: E77, puesto por el negocio al nacer, en el valor o en un header. El offset es solo la dirección en un log.", "Its own: E77, given by the business at birth, in the value or in a header. The offset is only the address in one log.", { a1: R(155, 40, "E77", "ok", 80), b1: R(155, 135, "E77", "ok", 80), q: null }],
  ];
  D["two-sends"] = [2,
    ["El productor numera lo que manda. Si reintenta el batch 7, el broker ve otra vez un 7 y no lo guarda de nuevo.", "The producer numbers what it sends. If it retries batch 7, the broker sees a 7 again and does not store it twice.", { ...chain([[...PROD, "", ["reintenta el 7", "retries 7"]], ["broker", "broker", "ok", ["ya tengo el 7", "I have 7"]]], { y: 60 }) }],
    ["Ahora tu código llama dos veces a send() con la misma venta. ¿Qué número lleva cada llamada?", "Now your code calls send() twice with the same sale. Which number does each call carry?", { ...chain([["send(E77)", "send(E77)", "hot"], ["send(E77)", "send(E77)", "hot"], ["broker", "broker", "", "?"]], { y: 60 }), a0: null }],
    ["El 7 y el 8: para el broker son dos cosas distintas, y guarda las dos. Lo repetido del negocio lo tiene que ver el negocio.", "7 and 8: for the broker they are two different things, and it stores both. What is repeated in the business is for the business to see.", { ...tray("r", 140, [["7: E77", "7: E77", "bad"], ["8: E77", "8: E77", "bad"]], { w: 100 }), b0: B(20, 60, 160, 54, "send(E77)", "", "7"), b1: B(240, 60, 160, 54, "send(E77)", "", "8"), b2: B(460, 60, 160, 54, "broker", "", ["guarda los dos", "stores both"]) }],
  ];
  D["admin-each"] = [2,
    ["Pedís dos tópicos en una sola llamada. Uno no existía. El otro, sí.", "You ask for two topics in one call. One did not exist. The other did.", { p: B(40, 80, 180, 54, "createTopics()"), a: B(400, 40, 200, 50, "orders", "", ["no existía", "did not exist"]), b: B(400, 130, 200, 50, "payments", "", ["ya existía", "already there"]), x: A(225, 100, 393, 68), y: A(225, 114, 393, 152) }],
    ["Una respuesta sola, «salió mal», no te dice cuál. ¿Qué forma tendría que tener la respuesta?", "A single answer, “it went wrong”, does not tell you which. What shape should the answer have?", { q: X(130, 175, "?", "big hot") }],
    ["Una por tópico: values() da un Future para cada nombre.", "One for each topic: values() gives a Future for each name.", { a: B(400, 40, 200, 50, "orders", "ok", ["creado", "created"]), b: B(400, 130, 200, 50, "payments", "bad", "TopicExistsException"), q: X(130, 175, "values()", "ok") }],
  ];
  D["timeout-doubt"] = [3,
    ["Mandás un cobro al banco, y la respuesta no llega.", "You send a charge to the bank, and the answer does not come.", chain([[...SALE, "", "E77"], ["cobrar", "charge"], [...BANK, "hot", "?"]])],
    ["Puede haberse perdido el pedido, y no se cobró. O se perdió la respuesta, y sí se cobró. Desde acá se ven igual.", "The request may have been lost, and nothing was charged. Or the answer was lost, and it was. From here they look the same.", { ...H(["¿se cobró o no?", "was it charged or not?"], "gold") }],
    ["Repetir a ciegas puede cobrar dos veces. No repetir puede no cobrar nunca. ¿Qué anotarías del lado del banco para poder preguntarle?", "Repeating blindly may charge twice. Not repeating may never charge. What would you note on the bank's side so that you can ask?", Q("?")],
    ["El ID de la venta, junto con el cobro y en la misma operación. Si E77 ya está, no se cobra otra vez.", "The ID of the sale, together with the charge and in the same operation. If E77 is there, it is not charged again.", { ...chain([[...SALE, "ok", "E77"], ["cobrar", "charge"], [...BANK, "ok", ["E77: cobrada", "E77: charged"]]]), h: null, ...Q(["¿ya está E77?", "is E77 there?"], "ok") }],
  ];
  D["outbox"] = [3,
    ["Hay que guardar la venta en la base y avisar por Kafka. Son dos escrituras, en dos sistemas.", "The sale has to be stored in the database and announced through Kafka. Two writes, in two systems.", { d: B(60, 75, 220, 60, ["base", "database"], "ok", ["venta guardada", "sale stored"]), k: B(380, 75, 200, 60, "Kafka", "", ["falta avisar", "not announced yet"]) }],
    ["Se cae entre una y otra: la venta está, y nadie se enteró.", "It crashes between one and the other: the sale is there, and nobody heard about it.", { k: B(380, 75, 200, 60, "Kafka", "bad", ["nadie avisó", "no announcement"]) }],
    ["La base sabe hacer dos escrituras de una sola vez, si las dos son suyas. ¿Qué escribirías ahí, además de la venta?", "The database can do two writes at once, if both are its own. What would you write there, besides the sale?", Q("?")],
    ["El aviso, en otra tabla y en la misma transacción. Después un relevo lo publica en Kafka.", "The announcement, in another table and in the same transaction. Later a relay publishes it to Kafka.", { d: L(40, 50, 260, 120, "ok"), n: X(170, 40, ["una transacción", "one transaction"], "ok"), s: B(60, 62, 220, 42, ["venta", "sale"], "ok"), o: B(60, 116, 220, 42, ["aviso (outbox)", "announcement (outbox)"], "ok"), x: A(305, 137, 374, 112), k: B(380, 75, 200, 60, "Kafka", "ok", ["lo publica un relevo", "a relay publishes it"]), q: null }],
    ["Si el relevo se cae después de publicar, publica otra vez. Quien recibe tiene que reconocer el ID.", "If the relay crashes after publishing, it publishes again. The receiver has to recognize the ID.", { k: B(380, 75, 200, 60, "Kafka", "gold", ["quizás dos veces", "maybe twice"]) }],
  ];
  D["reconcile"] = [2,
    ["Todo está en verde: los Connect workers andan y el lag es cero. Pero salieron cuatro ventas y llegaron tres.", "Everything is green: the Connect workers run and lag is zero. But four sales went out and three arrived.", { ...tray("a", 30, ["E1", "E2", "E3", "E4"], { w: 80 }), ...tray("b", 125, ["E1", "E2", "E4"], { w: 80 }), n: X(520, 58, ["salieron", "sent"], "", "middle"), m: X(520, 153, ["llegaron", "arrived"], "", "middle") }],
    ["¿Qué indicador de esos te dice cuál falta? Si ninguno, ¿qué compararías?", "Which of those gauges tells you which one is missing? If none does, what would you compare?", { q: X(320, 105, "?", "big hot") }],
    ["Las dos listas, ID por ID. Falta E3: se recupera, y se vuelve a mirar que haya llegado.", "The two lists, ID by ID. E3 is missing: you recover it, and look again that it arrived.", { a2: R(240, 40, "E3", "bad", 80), q: X(320, 105, ["¿dónde está E3?", "where is E3?"], "big bad") }],
  ];
  D["two-totals"] = [2,
    ["El norte vendió 3 y el sur 2. Un error le pone la misma clave a todo, y la cuenta da un solo total: 5.", "North sold 3 and south sold 2. A bug gives everything the same key, and the count gives a single total: 5.", opts([["norte", "north", "", "3"], ["sur", "south", "", "2"], ["lo que da", "what comes out", "gold", ["un total: 5", "one total: 5"]]], -1, 75, 56)],
    ["Tu test comprueba que la suma sea 5. Pasa. ¿Qué tendría que comprobar para fallar?", "Your test checks that the sum is 5. It passes. What should it check in order to fail?", { ...H(["suma = 5: pasa", "sum = 5: passes"], "ok"), ...Q("?") }],
    ["Cada total por separado, con su clave: norte 3 y sur 2.", "Each total on its own, with its key: north 3 and south 2.", { h: null, ...Q(["norte = 3 · sur = 2", "north = 3 · south = 2"], "ok") }],
  ];
  D["hot-key"] = [3,
    ["Un supermercado con tres cajas. Todos los del mismo apellido van a la misma.", "A supermarket with three tills. Everyone with the same surname goes to the same one.", { ...Object.fromEntries([0, 1, 2].flatMap(i => [["l" + i, L(150, 24 + i * 56, 440, 44)], ["n" + i, X(140, 51 + i * 56, "P" + i, "", "end")]])), a0: R(160, 33, "Leo", "", 50), b0: R(160, 89, "Mia", "", 50), c0: R(160, 145, "Ana", "hot", 50) }],
    ["Hay una familia enorme. Su caja no da abasto, y las otras miran.", "There is one huge family. Its till cannot cope, and the others watch.", Object.fromEntries([1, 2, 3, 4, 5, 6].map(i => ["c" + i, R(160 + i * 55, 145, "Ana", "hot", 50)]))],
    ["Agregar cajas no ayuda, porque van todos a la misma. ¿Qué número mirarías para descubrirlo: el total, o cada caja por separado?", "Adding tills does not help, because they all go to the same one. Which number would you look at to find out: the total, or each till on its own?", Q("?", "hot", 210)],
    ["Cada partición por separado: cuánto le entra, cuánto tarda y qué clave manda. Eso es una clave caliente.", "Each partition on its own: how much comes in, how long it takes and which key dominates. That is a hot key.", { l2: L(150, 136, 440, 44, "bad"), ...Q(["P2: una clave se lleva todo", "P2: one key takes it all"], "bad", 210) }],
  ];
  D["lag-not-done"] = [2,
    ["El consumidor lee un pago, se lo pasa al banco sin esperar y ya anota que terminó.", "The consumer reads a payment, hands it to the bank without waiting and already notes it is done.", chain([["leer", "read", "ok"], ["anotar", "note it", "ok", "lag 0"], [...BANK, "gold", ["en curso", "in progress"]]])],
    ["El banco falla. El lag sigue en cero. ¿Qué mide el lag, y qué no mide?", "The bank fails. Lag is still zero. What does lag measure, and what does it not?", { b2: B(460, 80, 160, 54, BANK, "bad", ["falló", "failed"]), ...H(["lag 0", "lag 0"], "ok"), ...Q("?") }],
    ["Mide lo leído y anotado, no lo cobrado. Hace falta contar los pagos sin cerrar, y cuánto hace que esperan.", "It measures what was read and noted, not what was charged. You need to count the payments not settled, and how long they have waited.", Q(["pagos sin cerrar: 1", "payments not settled: 1"], "bad")],
  ];
  D["age-lag"] = [2,
    ["Una sala de espera con tres personas. Sale una y entra otra: siempre son tres.", "A waiting room with three people. One leaves and another comes in: there are always three.", { ...tray("r", 80, [["2 min", "2 min"], ["1 min", "1 min"], ["0 min", "0 min"]], { w: 90 }), ...H(["esperando: 3", "waiting: 3"]) }],
    ["Dos horas después siguen siendo tres. Pero mirá cuánto lleva una de ellas. ¿Alcanza con contar cabezas?", "Two hours later there are still three. But look how long one of them has waited. Is counting heads enough?", { r0: R(70, 90, "120 min", "hot", 90), ...Q("?") }],
    ["No: cuántos esperan y cuánto esperan son cosas distintas. Hay que mirar el lag y también la edad de lo más viejo.", "No: how many wait and how long they wait are different things. Look at lag and also at the age of the oldest.", { r0: R(70, 90, "120 min", "bad", 90), ...Q(["lag parejo, espera en alza", "flat lag, rising wait"], "bad") }],
  ];
  D["seek"] = [2,
    ["Un lector tiene dos cosas: el dedo, que marca lo próximo que lee, y el señalador guardado, para cuando vuelva.", "A reader has two things: a finger, on what it reads next, and the saved bookmark, for when it comes back.", { ...tray("r", 80, ["0", "1", "2", "3", "4", "5"]), f: X(306, 70, ["dedo", "finger"], "hot"), k: X(306, 146, ["señalador", "bookmark"], "gold") }],
    ["Con seek() vuelve al 1. ¿Qué se movió: el dedo, el señalador, el log, los otros lectores?", "With seek() it goes back to 1. What moved: the finger, the bookmark, the log, the other readers?", Q("seek(1)")],
    ["Solo el dedo. El señalador se mueve si después confirma. Y con assign() elige la partición, sin grupo que la reparta.", "Only the finger. The bookmark moves if it commits later. And with assign() it picks the partition, with no group dealing it.", { f: X(147, 70, ["dedo", "finger"], "ok") }],
  ];
  D["acks-zero"] = [2,
    ["Echás una carta al buzón y te vas. Nadie te avisa si llegó.", "You drop a letter in the box and leave. Nobody tells you if it arrived.", chain([PROD, ["red", "network", "dim"], ["broker", "broker", "", "?"]])],
    ["No recibiste ninguna queja. ¿Eso prueba que llegó, o solo que no preguntaste?", "You got no complaint. Does that prove it arrived, or only that you did not ask?", Q(["sin errores", "no errors"])],
    ["Que no preguntaste. Con acks=0 no se espera respuesta, así que no hay prueba de nada.", "That you did not ask. With acks=0 no answer is awaited, so there is proof of nothing.", { b2: B(460, 80, 160, 54, "broker", "bad", ["quizás nunca llegó", "maybe never arrived"]), ...Q("acks=0", "bad") }],
  ];
  D["transitive"] = [2,
    ["Tres versiones de un schema. La 3 se compara con la 2, y pasa. Antes, la 2 pasó con la 1.", "Three versions of a schema. 3 is compared with 2, and passes. Before that, 2 passed with 1.", { ...chain([["v1", "v1"], ["v2", "v2"], ["v3", "v3", "hot"]]), x: X(210, 60, "✓", "big ok"), y: X(430, 60, "✓", "big ok") }],
    ["En el tópico todavía hay datos de la versión 1, y vas a leerlo entero. ¿Qué par nadie comparó?", "The topic still has data of version 1, and you are going to read all of it. Which pair did nobody compare?", Q("?")],
    ["La 3 con la 1. BACKWARD mira solo la última; BACKWARD_TRANSITIVE, todas.", "3 with 1. BACKWARD looks only at the last one; BACKWARD_TRANSITIVE, at all of them.", Q("v3 ↔ v1", "bad")],
  ];
  D["field-number"] = [2,
    ["En Protobuf viaja el número del campo, no su nombre: 1 es el id y 2 el monto.", "In Protobuf the number of the field travels, not its name: 1 is the id and 2 the amount.", { ...tray("r", 40, [["1 → E77", "1 → E77", "ok"], ["2 → 50", "2 → 50", "gold"]], { w: 150 }), a: B(60, 120, 240, 50, "1 = id"), b: B(340, 120, 240, 50, ["2 = monto", "2 = amount"]) }],
    ["Alguien ordena el archivo y los numera de nuevo: ahora 2 es la butaca. ¿Cómo se lee el registro viejo?", "Someone tidies the file and numbers them again: now 2 is the seat. How is the old record read?", { b: B(340, 120, 240, 50, ["2 = butaca", "2 = seat"], "hot"), q: X(320, 205, "?", "big hot") }],
    ["Como butaca 50. Los números no se cambian ni se reutilizan: los que se retiran, se reservan.", "As seat 50. Numbers are not changed or reused: the ones you retire, you reserve.", { b: B(340, 120, 240, 50, ["butaca 50", "seat 50"], "bad"), q: null }],
  ];
  D["bootstrap"] = [2,
    ["Llamás a la recepción y te atienden. Te dan el interno de la persona que buscás.", "You call the front desk and they answer. They give you the extension of the person you want.", chain([["cliente", "client"], ["bootstrap", "bootstrap", "ok", ["atiende", "answers"]], ["líder", "leader", "", "broker-2:9092"]])],
    ["Marcás el interno, y desde tu teléfono no existe. La recepción anda bien. ¿Qué revisarías?", "You dial the extension, and from your phone it does not exist. The front desk works fine. What would you check?", { b2: B(460, 80, 160, 54, ["líder", "leader"], "hot", ["no contesta", "no answer"]), ...Q("?") }],
    ["La dirección que el broker anuncia: advertised.listeners. Tiene que servir desde donde corre el cliente.", "The address the broker advertises: advertised.listeners. It has to work from where the client runs.", { b2: B(460, 80, 160, 54, ["líder", "leader"], "bad", "broker-2:9092"), ...Q("advertised.listeners", "ok") }],
  ];
  D["handoff"] = [2,
    ["Un turno termina y otro empieza. Hay trabajo a medio hacer, y un cuaderno donde se anota hasta dónde se llegó.", "One shift ends and another begins. There is work half done, and a notebook to write down how far you got.", { a: B(20, 85, 140, 50, ["irse", "leave"]), b: B(173, 85, 140, 50, ["anotar", "note it"]), c: B(326, 85, 140, 50, ["no tomar más", "take no more"]), d: B(479, 85, 140, 50, ["terminar", "finish"]) }],
    ["Si anotás antes de terminar, lo que falta se pierde. Si te vas antes de anotar, ya no te dejan. ¿En qué orden lo harías?", "If you note it before you finish, the rest is lost. If you leave before you note it, they no longer let you. In which order would you do it?", Q("?")],
    ["No tomar más, terminar, anotar y recién ahí irse: todo mientras la partición todavía es tuya.", "Take no more, finish, note it and only then leave: all of it while the partition is still yours.", { c: B(20, 85, 140, 50, ["no tomar más", "take no more"], "ok", "1"), d: B(173, 85, 140, 50, ["terminar", "finish"], "ok", "2"), b: B(326, 85, 140, 50, ["anotar", "note it"], "ok", "3"), a: B(479, 85, 140, 50, ["irse", "leave"], "ok", "4"), q: null }],
  ];
  D["serde-both"] = [2,
    ["Un registro tiene dos partes, y cada una se convierte a bytes con su propio traductor.", "A record has two parts, and each one is turned into bytes by its own translator.", { ...tray("r", 40, [["clave", "key", "gold"], ["valor", "value", "ok"]], { w: 200 }), a: B(70, 120, 200, 46, ["traductor de clave", "key translator"]), b: B(275, 120, 200, 46, ["traductor de valor", "value translator"]) }],
    ["El test lee el valor, y está bien. En producción falla la otra mitad. ¿Qué dejó sin mirar el test?", "The test reads the value, and it is right. In production the other half fails. What did the test leave out?", { b: B(275, 120, 200, 46, ["traductor de valor", "value translator"], "ok", ["probado", "tested"]), a: B(70, 120, 200, 46, ["traductor de clave", "key translator"], "hot", "?") }],
    ["La clave. Hay que leer la salida con los dos deserializers que se usan de verdad.", "The key. The output has to be read with the two deserializers that are really used.", { a: B(70, 120, 200, 46, "key.deserializer", "ok", ["probado", "tested"]), b: B(275, 120, 200, 46, "value.deserializer", "ok", ["probado", "tested"]) }],
  ];
  D["fetch-ahead"] = [2,
    ["El cocinero ya tiene todos los pedidos en la mesada, pero terminó dos.", "The cook already has every order on the counter, but has finished two.", { ...tray("r", 80, ["0||ok", "1||ok", "2||gold", "3||gold", "4||gold", "5||gold"]), f: X(400, 70, ["traído", "fetched"], "gold"), k: X(200, 146, ["anotado", "noted"], "ok") }],
    ["Uno mide cuánto falta traer. Otro, cuánto falta anotar. ¿Darían lo mismo?", "One measures how much is left to fetch. Another, how much is left to note. Would they give the same?", Q("?")],
    ["No: por traer, 0; por confirmar, 4. El consumidor va adelantado respecto de lo que terminó.", "No: to fetch, 0; to commit, 4. The consumer is ahead of what it has finished.", Q(["por traer 0 · por confirmar 4", "to fetch 0 · to commit 4"], "ok")],
  ];
  D["acl"] = [2,
    ["En la puerta te piden el documento: ya saben quién sos.", "At the door they ask for your ID: now they know who you are.", chain([["quién sos", "who you are", "ok"], ["portero", "doorkeeper"], ["orders", "orders"]])],
    ["Eso no dice a qué salas podés entrar, ni si podés mirar o tocar. ¿Qué lista le falta al portero?", "That does not say which rooms you may enter, or whether you may look or touch. Which list does the doorkeeper need?", Q("?")],
    ["Quién, qué operación y sobre qué: la aplicación billing puede leer de orders. Eso es una ACL.", "Who, which operation and on what: the application billing may read from orders. That is an ACL.", { ...chain([["billing", "billing", "ok"], ["READ", "READ", "ok"], ["orders", "orders", "ok"]]), ...Q("ACL", "ok") }],
  ];
  D["rpo-rto"] = [2,
    ["Una línea de tiempo: la última copia, el desastre, y el momento en que todo vuelve a andar.", "A timeline: the last copy, the disaster, and the moment when everything works again.", { l: L(40, 105, 560, 4), a: B(40, 60, 140, 40, ["última copia", "last copy"], "ok"), b: B(250, 60, 140, 40, ["desastre", "disaster"], "bad"), c: B(460, 60, 140, 40, ["anda de nuevo", "works again"], "ok") }],
    ["Hay dos preguntas distintas: cuánto trabajo se perdió, y cuánto tiempo estuviste parado. ¿Qué tramo contesta cada una?", "There are two different questions: how much work was lost, and how long you were stopped. Which stretch answers each?", { p: X(215, 135, "?", "big hot"), q: X(425, 135, "?", "big hot") }],
    ["RPO es el de la izquierda: datos que aceptás perder. RTO, el de la derecha: tiempo que aceptás estar parado.", "RPO is the one on the left: data you accept losing. RTO, the one on the right: time you accept being stopped.", { p: X(215, 135, ["RPO: datos", "RPO: data"], "big ok"), q: X(425, 135, ["RTO: tiempo", "RTO: time"], "big ok") }],
  ];

  const list = s => s.trim().split(/\s+/);
  // One animation for each question of the two forms, in their order.
  window.FORM_ANIM = {
    A: list(`segments offset-place key-bytes group-share all-isr two-roles offset-stays tombstone order-scope offset-place
      compact-keep in-sync mod-change business-id send-receipt truck retry-which two-sends poll-late next-offset
      reset-when txn-order txn-limit backward-field who-first doors admin-each new-group fencing commit-first
      timeout-doubt stream-table rekey rekey changelog grace join-triggers windows-kinds source-sink tasks-max
      converter converter connector-status outbox outbox connect-state reconcile test-driver stream-time commit-first
      backward-field two-totals lag-def lag-grows hot-key retry-quiet changelog business-id lag-not-done hot-key`),
    B: list(`business-id hot-key copies-brokers reset-when trace-header entity-order all-isr acks-all c-tombstone-time order-scope
      two-cleanups entity-order in-sync seek full-buffer acks-zero idem-conflict send-receipt threads commit-after
      commit-modes seek read-committed read-committed transitive field-number bootstrap doors partition-count txn-offsets
      handoff global-table stateful app-id windows-kinds join-triggers stateful stream-time source-sink connect-parts
      plugin-path smt timeout-doubt tasks-max sink-offsets dlq-why restart-task mock-producer commit-after serde-both
      grace c-replication fetch-ahead rebalance-loop lag-grows reconcile age-lag compress-path timeout-doubt trace-header`),
  };
  // The mechanism of each case.
  window.CASE_ANIM = {
    log: ["offset-place", "seek"], keys: ["key-order", "hot-key"], replicas: ["all-isr", "in-sync"], replay: ["compact-keep", "tombstone"], producer: ["idem-retry", "two-sends"],
    groups: ["group-share", "handoff"], commits: ["commit-first", "commit-after"], transactions: ["txn-offsets", "fencing"], schemas: ["backward-field", "who-first"], deployment: ["bootstrap", "doors"],
    streams: ["rekey", "changelog"], windows: ["grace", "stream-time"], connect: ["converter", "connect-state"], cdc: ["outbox", "timeout-doubt"], tests: ["test-driver", "two-totals"],
    metrics: ["lag-not-done", "age-lag"], incident: ["timeout-doubt", "reconcile"],
  };
  // One for each term of the vocabulary, in its order (RECALL.glossary).
  window.GLOSS_ANIM = list(`envelope truck pull copies-brokers two-groups order-scope offset-place key-order envelope trace-header
    serde-both group-share next-offset lag-def rebalance-kinds heartbeat who-elects in-sync all-isr copies-brokers
    high-watermark read-committed acks-all min-low metadata-log majority week segments compact-keep tombstone
    commit-after idem-retry txn-offsets fencing schema-id backward-field connect-parts cdc-log outbox stream-table
    stream-table changelog grace acl rpo-rto`);
})();
