// The animations of Kafka Streams and of Testing. Their format is in anim.js.
(() => {
  const { B, L, R, A, X, tray, chain, opts, Q, H, card } = window.AK, D = window.ANIM;
  const TASK = i => ["tarea " + i, "task " + i], INST = n => ["instancia " + n, "instance " + n], TEST = ["tu test", "your test"];

  D["stream-table"] = [2,
    ["Tres registros, los tres con la clave de la butaca B12: libre, reservada, vendida.", "Three records, all with the key of seat B12: free, held, sold.", tray("r", 30, [["libre", "free"], ["reservada", "held"], ["vendida", "sold"]], { w: 100 })],
    ["Se pueden leer como una historia, o como el cartel que dice cómo está la butaca ahora. ¿Cuántos renglones tiene cada lectura?", "You can read them as a story, or as the board that says how the seat is now. How many lines does each reading have?", { a: B(60, 110, 240, 60, ["historia", "story"], "hot", ["¿cuántos?", "how many?"]), b: B(340, 110, 240, 60, ["cartel", "board"], "hot", ["¿cuántos?", "how many?"]) }],
    ["KStream: tres hechos. KTable: uno, el último valor de la clave.", "KStream: three facts. KTable: one, the last value of the key.", { a: B(60, 110, 240, 60, "KStream", "ok", ["tres hechos", "three facts"]), b: B(340, 110, 240, 60, "KTable", "ok", ["B12 = vendida", "B12 = sold"]) }],
  ];
  D["global-table"] = [3,
    ["Una tabla de clientes, partida entre dos instancias: cada una guarda la mitad.", "A table of customers, split between two instances: each one keeps half.", { i1: L(30, 50, 270, 110), i2: L(340, 50, 270, 110), n1: X(165, 40, INST("A")), n2: X(475, 40, INST("B")), t1: B(50, 100, 230, 44, ["clientes 1 a 50", "customers 1 to 50"]), t2: B(360, 100, 230, 44, ["clientes 51 a 100", "customers 51 to 100"]) }],
    ["A la instancia A le llega un pedido del cliente 80.", "Instance A gets an order from customer 80.", { o: R(120, 62, ["pedido, cliente 80", "order, customer 80"], "hot", 150) }],
    ["Ese cliente está en la otra. La tabla es chica y cambia poco. ¿Qué harías para que nunca falte?", "That customer is in the other one. The table is small and changes little. What would you do so that it is never missing?", Q("?")],
    ["Guardarla entera en cada instancia: GlobalKTable. No pide co-partición; a cambio, ocupa más.", "Keep it whole in every instance: GlobalKTable. It needs no co-partitioning; in return, it takes more room.", { t1: B(50, 100, 230, 44, ["clientes 1 a 100", "customers 1 to 100"], "ok"), t2: B(360, 100, 230, 44, ["clientes 1 a 100", "customers 1 to 100"], "ok"), ...Q("GlobalKTable", "ok") }],
  ];
  D["stateful"] = [2,
    ["Un operador mira un registro por vez. Para algunas tareas le alcanza con ese; para otras tiene que acordarse de los de antes.", "An operator looks at one record at a time. For some jobs that one is enough; for others it has to remember the ones before.", { ...tray("r", 30, ["r1", "r2", "r3||hot"], { w: 70 }), o: B(220, 110, 200, 50, ["operador", "operator"]) }],
    ["Hacele la misma pregunta a cada uno de la lista: para contestar por este registro, ¿necesita haber visto otros?", "Ask the same about each one on the list: to answer for this record, does it need to have seen others?", { m: B(450, 110, 160, 50, ["¿memoria?", "memory?"], "hot") }],
    ["Contar, sumar y unir dos flujos necesitan memoria: un state store. filter y mapValues miran y olvidan.", "Counting, adding and joining two streams need memory: a state store. filter and mapValues look and forget.", { o: B(60, 110, 250, 50, "filter · mapValues", "", ["sin estado", "stateless"]), m: B(340, 110, 250, 50, "count · join", "ok", ["con estado", "stateful"]) }],
  ];
  D["rekey"] = [3,
    ["Los pedidos vienen por número de pedido. Querés contarlos por cliente.", "Orders come by order number. You want to count them by customer.", { t0: L(40, 30, 240, 60), t1: L(40, 120, 240, 60), n0: X(160, 24, TASK(0)), n1: X(160, 114, TASK(1)), r0: R(60, 47, ["pedido 1", "order 1"], "", 90), r1: R(60, 137, ["pedido 2", "order 2"], "", 90) }],
    ["Les cambiás la clave. Los dos son de Ana, pero están en tareas distintas.", "You change their key. Both are Ana's, but they are in different tasks.", { r0: R(60, 47, "Ana", "hot", 90), r1: R(60, 137, "Ana", "hot", 90) }],
    ["Cada tarea cuenta lo suyo: uno y uno, en vez de dos. ¿Qué tiene que pasar antes de contar?", "Each task counts its own: one and one, instead of two. What has to happen before counting?", { q: X(460, 110, "?", "big hot") }],
    ["Que pasen por un tópico de reparto: cada clave nueva va a su partición, y las dos Ana a la misma tarea.", "They go through a repartition topic: each new key goes to its partition, and both Anas to the same task.", { q: X(460, 40, ["tópico de reparto", "repartition topic"], "ok"), l: L(350, 60, 250, 60, "ok"), r0: R(370, 77, "Ana", "ok", 90), r1: R(470, 77, "Ana", "ok", 90) }],
    ["mapValues() no toca la clave, así que no necesita ese paso.", "mapValues() does not touch the key, so it does not need that step.", { z: X(475, 160, ["mapValues(): sin reparto", "mapValues(): no repartition"], "") }],
  ];
  D["copartition"] = [3,
    ["Para unir pedidos con clientes, la tarea 0 lee la partición 0 de cada lado; la 1, la 1.", "To join orders with customers, task 0 reads partition 0 of each side; task 1, number 1.", { h1: X(130, 26, ["pedidos: 3", "orders: 3"]), h2: X(510, 26, ["clientes: 3", "customers: 3"]), ...Object.fromEntries([0, 1, 2].flatMap(i => [["p" + i, B(60, 40 + i * 50, 140, 40, "P" + i)], ["c" + i, B(440, 40 + i * 50, 140, 40, "P" + i)], ["t" + i, B(270, 40 + i * 50, 100, 40, TASK(i), "ok")]])) }],
    ["Ahora clientes tiene solo dos particiones. La misma clave, dividida por 3 y por 2, da números distintos.", "Now customers has only two partitions. The same key, divided by 3 and by 2, gives different numbers.", { h2: X(510, 26, ["clientes: 2", "customers: 2"], "bad"), c2: null, p2: B(60, 140, 140, 40, "P2", "hot", "Ana"), c1: B(440, 90, 140, 40, "P1", "hot", "Ana") }],
    ["Ana está en la P2 de un lado y en la P1 del otro. ¿Qué tarea las ve juntas? ¿Qué tendría que ser igual?", "Ana is in P2 on one side and in P1 on the other. Which task sees both? What would have to be the same?", Q("?", "hot", 210)],
    ["Ninguna. Hace falta la misma cantidad de particiones, y la misma forma de repartir por clave.", "None. You need the same number of partitions, and the same way of sharing out by key.", { h2: X(510, 26, ["clientes: 3", "customers: 3"], "ok"), c1: B(440, 90, 140, 40, "P1"), c2: B(440, 140, 140, 40, "P2", "ok", "Ana"), p2: B(60, 140, 140, 40, "P2", "ok", "Ana"), q: null }],
  ];
  D["join-triggers"] = [3,
    ["Dos flujos: pedidos y pagos. Llega un pedido; su pago puede llegar en un segundo, mañana o nunca.", "Two streams: orders and payments. An order arrives; its payment may arrive in a second, tomorrow or never.", { a: B(40, 40, 180, 50, ["pedidos", "orders"], "hot", ["flujo", "stream"]), b: B(40, 130, 180, 50, ["pagos", "payments"], "", ["flujo", "stream"]), j: B(400, 85, 180, 50, ["¿espera?", "does it wait?"], "gold"), x: A(225, 65, 394, 100), y: A(225, 155, 394, 120) }],
    ["Distinto es buscar en una tabla: el cliente ya está ahí, o no está. Se mira en el momento.", "Looking up in a table is different: the customer is already there, or is not. You look at that moment.", { b: B(40, 130, 180, 50, ["clientes", "customers"], "", ["tabla", "table"]), j: B(400, 85, 180, 50, ["mira ahora", "looks now"], "ok") }],
    ["Uno de los dos necesita un límite de tiempo para no guardar pedidos toda la vida. ¿Cuál?", "One of the two needs a time limit so as not to keep orders forever. Which one?", Q("?", "hot", 212)],
    ["El de dos flujos: siempre lleva una ventana. Si las horas están muy lejos, no se unen aunque la clave sea igual.", "The one with two streams: it always has a window. If the times are too far apart, they do not join even with the same key.", { b: B(40, 130, 180, 50, ["pagos", "payments"], "", ["flujo", "stream"]), j: B(400, 85, 180, 50, ["ventana", "window"], "ok", "JoinWindows"), q: null }],
    ["En el de flujo con tabla dispara solo el flujo. Si la tabla cambia después, lo que ya salió no se corrige.", "In the one of a stream with a table only the stream triggers. If the table changes later, what already came out is not corrected.", { b: B(40, 130, 180, 50, ["clientes", "customers"], "dim", ["no dispara", "does not trigger"]), j: B(400, 85, 180, 50, ["mira ahora", "looks now"], "ok"), y: null }],
  ];
  D["changelog"] = [2,
    ["La cuenta vive en el disco de la máquina. Es rápido, y si la máquina se rompe se va con ella.", "The count lives on the disk of the machine. It is fast, and if the machine breaks it goes with it.", { i: B(40, 60, 200, 60, INST("A"), "", "Ana = 3, Leo = 1") }],
    ["¿Qué tendrías que haber ido escribiendo en Kafka, con cada cambio, para que otra máquina la rehaga?", "What would you have had to write to Kafka, on each change, for another machine to rebuild it?", { i: B(40, 60, 200, 60, INST("A"), "off", ["rota", "broken"]), n: B(400, 60, 200, 60, INST("B"), "hot", ["vacía", "empty"]), ...Q("?") }],
    ["Cada cambio, en un tópico compactado: el changelog. La otra lo lee de principio a fin y sigue contando.", "Each change, in a compacted topic: the changelog. The other one reads it from start to end and carries on counting.", { ...tray("r", 145, ["Ana=1", "Leo=1", "Ana=2", "Ana=3||ok"], { w: 80 }), n: B(400, 60, 200, 60, INST("B"), "ok", "Ana = 3, Leo = 1"), q: null }],
  ];
  D["standby"] = [2,
    ["Se cae una instancia. Otra toma su trabajo, pero antes tiene que rehacer la cuenta leyendo el changelog: minutos.", "An instance fails. Another takes its work, but first it has to rebuild the count by reading the changelog: minutes.", chain([[...INST("A"), "off"], ["changelog", "changelog", "gold", ["minutos", "minutes"]], [...INST("B"), "hot", ["rehaciendo", "rebuilding"]]])],
    ["¿Qué tendría que haber tenido la segunda para arrancar en segundos?", "What would the second one have needed to have to start in seconds?", Q("?")],
    ["Una copia casi al día, que iba siguiendo el changelog: eso piden num.standby.replicas. Por defecto es 0: no hay ninguna.", "A nearly up to date copy, that was following the changelog: that is what num.standby.replicas asks for. By default it is 0: there is none.", { ...chain([[...INST("A"), "off"], ["changelog", "changelog", "gold"], [...INST("B"), "ok", ["con su copia lista", "with its copy ready"]]]), ...Q("num.standby.replicas", "ok") }],
  ];
  D["app-id"] = [2,
    ["Varias instancias de la misma aplicación tienen que encontrarse en un grupo, compartir tópicos internos y guardar su estado en una carpeta.", "Several instances of the same application have to meet in a group, share internal topics and keep their state in a folder.", opts([["grupo", "group"], ["tópicos internos", "internal topics"], ["carpeta", "folder"]])],
    ["Las tres cosas necesitan un nombre, y tiene que ser el mismo en todas las instancias. ¿Cuántos ajustes harían falta?", "All three need a name, and it has to be the same in every instance. How many settings would it take?", Q("?")],
    ["Uno solo: application.id. Si lo cambiás, la aplicación empieza como nueva, sin offsets ni estado.", "Just one: application.id. If you change it, the application starts as new, with no offsets or state.", { ...opts([["grupo", "group", "ok", "shop"], ["tópicos internos", "internal topics", "ok", "shop-…-changelog"], ["carpeta", "folder", "ok", "/shop"]], -1, 80, 56), ...Q("application.id = shop", "ok") }],
  ];
  const tk = (n, who) => ({ ...Object.fromEntries([0, 1, 2, 3].map(i => ["t" + i, i < n ? R(who[i] ? 355 + (i % 2) * 90 : 65 + (i % 2) * 90, 72, TASK(i), "hot", 80) : null])) });
  D["tasks-count"] = [2,
    ["Una entrada con cuatro particiones da cuatro tareas. Un hilo se las lleva todas.", "An input with four partitions gives four tasks. One thread takes them all.", { h1: L(50, 55, 540, 60), n1: X(320, 45, ["hilo 1", "thread 1"]), ...Object.fromEntries([0, 1, 2, 3].map(i => ["t" + i, R(75 + i * 128, 72, TASK(i), "hot", 100)])) }],
    ["Agregás un hilo. Se reparten. ¿Cambió la cantidad de tareas? ¿De qué depende, entonces?", "You add a thread. They share them. Did the number of tasks change? What does it depend on, then?", { h1: L(50, 55, 255, 60), n1: X(177, 45, ["hilo 1", "thread 1"]), h2: L(335, 55, 255, 60), n2: X(462, 45, ["hilo 2", "thread 2"]), t0: R(65, 72, TASK(0), "hot", 100), t1: R(180, 72, TASK(1), "hot", 100), t2: R(350, 72, TASK(2), "hot", 100), t3: R(465, 72, TASK(3), "hot", 100), ...Q("?") }],
    ["De las particiones de la entrada, una tarea por cada una: con seis, seis. Los hilos solo se las reparten.", "On the partitions of the input, one task for each: with six, six. Threads only share them out.", Q(["6 particiones = 6 tareas", "6 partitions = 6 tasks"], "ok")],
  ];

  // Time
  const win = (k, x, w, y, cls = "") => ({ ["w" + k]: L(x, y, w, 34, cls) });
  D["windows-kinds"] = [2,
    ["Tres formas de cortar el tiempo. Una pone los cortes uno al lado del otro.", "Three ways to cut time. One puts the slices side by side.", { ...win(0, 60, 160, 30), ...win(1, 222, 160, 30), ...win(2, 384, 160, 30), n0: X(50, 52, "1", "big", "end") }],
    ["Otra avanza de a poco, y se pisan. La última no tiene largo fijo: sigue mientras haya actividad. ¿En cuál un registro cae en dos a la vez?", "Another one advances little by little, and they overlap. The last one has no fixed length: it goes on while there is activity. In which one does a record fall in two at once?", { ...win(3, 60, 220, 82), ...win(4, 150, 220, 94), ...win(5, 240, 220, 106), n1: X(50, 110, "2", "big", "end"), ...win(6, 60, 260, 158), ...win(7, 420, 90, 158), n2: X(50, 180, "3", "big", "end"), g: X(370, 180, ["silencio", "silence"], "sm") }],
    ["En la segunda, hopping. La primera es tumbling, y la tercera, session.", "In the second, hopping. The first is tumbling, and the third, session.", { m0: X(600, 52, "tumbling", "", "middle"), m1: X(600, 110, "hopping", "ok", "middle"), m2: X(600, 180, "session", "", "middle"), n1: X(50, 110, "2", "big ok", "end") }],
  ];
  const axis = (t, more) => ({ ax: L(60, 120, 520, 4), now: L(60 + t * 26 - 2, 60, 4, 70, "hot"), nw: X(60 + t * 26, 150, ["tiempo del flujo: " + t, "stream time: " + t], "hot"), w: L(60, 70, 260, 44, "ok"), wn: X(190, 60, ["ventana 0 a 10", "window 0 to 10"], "ok"), ...more });
  D["grace"] = [3,
    ["Una ventana junta lo que pasó entre 0 y 10. Los registros traen su hora, y a veces llegan desordenados.", "A window gathers what happened between 0 and 10. Records bring their own time, and sometimes they arrive out of order.", axis(7, { r0: R(110, 79, "3", "", 34), r1: R(225, 79, "7", "", 34) })],
    ["Ya pasó uno de las 11, y recién ahora llega el de las 9.", "One from 11 already went by, and only now the one from 9 arrives.", axis(11, { r2: R(290, 20, "9", "hot", 34) })],
    ["Si la puerta se cerrara justo en el 10, quedaría afuera. ¿Qué le agregarías a la ventana?", "If the door closed exactly at 10, it would be left out. What would you add to the window?", Q("?", "hot", 200)],
    ["Un rato más, medido en el tiempo del flujo: la gracia. Con 5, cierra cuando el flujo llega a 15.", "A little longer, measured in stream time: the grace period. With 5, it closes when the stream gets to 15.", { g: L(322, 70, 128, 44, "gold"), gn: X(386, 97, ["gracia: 5", "grace: 5"], "gold"), r2: R(270, 79, "9", "ok", 34), q: null }],
    ["Uno de las 8 que llegue cuando el flujo va por 16 ya no entra.", "One from 8 that arrives when the stream is at 16 does not get in.", axis(16, { r3: R(500, 20, "8", "bad", 34) })],
  ];
  D["suppress"] = [2,
    ["Una cuenta por ventana avisa cada vez que cambia: 1, 2, 3, 4. A quien lee solo le sirve el resultado final.", "A count per window reports each time it changes: 1, 2, 3, 4. The reader only needs the final result.", tray("r", 60, ["1", "2", "3", "4"], { w: 70 })],
    ["Para mandar uno solo hay que saber que ya no va a cambiar. ¿En qué momento se sabe?", "To send only one you have to know it will not change any more. At what moment do you know?", Q("?")],
    ["Cuando la ventana cierra, con su gracia. suppress() guarda los avisos hasta entonces.", "When the window closes, grace included. suppress() holds the reports back until then.", { r0: R(70, 70, "1", "off", 70), r1: R(145, 70, "2", "off", 70), r2: R(220, 70, "3", "off", 70), r3: R(295, 70, "4", "ok", 70), ...Q("suppress(untilWindowCloses(…))", "ok") }],
  ];
  D["which-time"] = [2,
    ["Una venta pasa a las 9:58. El teléfono está sin señal, y el registro llega a las 10:20.", "A sale happens at 9:58. The phone has no signal, and the record arrives at 10:20.", chain([["pasa", "happens", "", "9:58"], ["viaja", "travels", "dim"], ["llega", "arrives", "", "10:20"]])],
    ["Hay que sumarla a las ventas de las 9 o a las de las 10. Si se usara el reloj de la máquina, ¿qué daría repetir el cálculo mañana?", "It has to count in the sales of 9 or in those of 10. If the clock of the machine were used, what would repeating the calculation tomorrow give?", Q("?")],
    ["La hora que trae el registro: 9:58, y va con las de las 9. Se puede cambiar con un TimestampExtractor.", "The time the record brings: 9:58, and it goes with those of 9. A TimestampExtractor can change it.", { ...chain([["pasa", "happens", "ok", "9:58"], ["viaja", "travels", "dim"], ["llega", "arrives", "", "10:20"]]), ...Q(["ventana de las 9", "window of 9"], "ok") }],
  ];
  D["stream-time"] = [2,
    ["Hay un reloj que no funciona solo: avanza con la hora de cada registro que llega.", "There is a clock that does not run by itself: it moves with the time of each record that arrives.", { ...tray("r", 60, ["10:00", "10:01", "10:03||hot"], { w: 80 }), c: B(420, 130, 180, 50, ["tiempo del flujo", "stream time"], "hot", "10:03") }],
    ["Es de noche y no llega nada. En la pared ya son las 10:30. ¿Qué hora marca el otro?", "It is night and nothing arrives. On the wall it is 10:30 already. What time does the other one show?", { p: B(40, 130, 180, 50, ["reloj de pared", "wall clock"], "", "10:30"), c: B(420, 130, 180, 50, ["tiempo del flujo", "stream time"], "hot", "?") }],
    ["10:03, quieto. Lo que dependa de él no se dispara. Para eso está WALL_CLOCK_TIME.", "10:03, still. Whatever depends on it does not fire. That is what WALL_CLOCK_TIME is for.", { c: B(420, 130, 180, 50, ["tiempo del flujo", "stream time"], "bad", ["10:03, parado", "10:03, stopped"]), p: B(40, 130, 180, 50, ["reloj de pared", "wall clock"], "ok", "WALL_CLOCK_TIME") }],
  ];

  // Running it
  D["eos-v2"] = [2,
    ["Leer, cambiar el estado, escribir. Si se cae en el medio, por defecto repite: al menos una vez.", "Read, change the state, write. If it crashes in the middle, by default it repeats: at least once.", chain([["leer", "read"], ["estado", "state"], ["escribir", "write"]])],
    ["Se pueden meter las tres en una transacción sin escribir código. El ajuste habla de la garantía de procesamiento. ¿Cómo se llamaría?", "The three can go in one transaction with no code to write. The setting is about the guarantee of processing. What would its name be?", { l: L(8, 66, 624, 82, "hot"), ...Q("?") }],
    ["processing.guarantee, y el valor es exactly_once_v2.", "processing.guarantee, and the value is exactly_once_v2.", { l: L(8, 66, 624, 82, "ok"), ...Q("processing.guarantee = exactly_once_v2", "ok") }],
  ];
  D["cache"] = [2,
    ["La clave Ana cambia cinco veces en un segundo. Cada cambio pasa primero por una memoria intermedia.", "The key Ana changes five times in one second. Each change goes first through a cache.", { ...tray("r", 30, ["1", "2", "3", "4", "5"], { w: 60 }), c: B(220, 120, 200, 50, ["memoria intermedia", "cache"], "gold", "Ana = ?") }],
    ["Guarda un solo lugar por clave, y manda lo que tiene cada tanto. ¿Qué hay en el lugar de Ana cuando le toca mandar?", "It keeps one place per key, and sends what it has now and then. What is in Ana's place when it is time to send?", Q("?", "hot", 205)],
    ["El último, 5: los demás se pisaron. No se perdió nada. Con la memoria en cero sale cada cambio.", "The last one, 5: the others were overwritten. Nothing was lost. With the cache at zero every change goes out.", { c: B(220, 120, 200, 50, ["memoria intermedia", "cache"], "ok", "Ana = 5"), r4: R(330, 40, "5", "ok", 60), q: null }],
  ];
  D["interactive"] = [2,
    ["La cuenta ya está hecha, adentro de la aplicación. Para mostrarla, uno la escribe en un tópico, la pasa a una base y la consulta ahí.", "The count is already done, inside the application. To show it, one writes it to a topic, moves it to a database and queries it there.", chain([["cuenta", "count", "ok"], ["tópico", "topic", "dim"], ["base", "database", "dim"], ["pantalla", "screen"]])],
    ["Son dos pasos para volver a un dato que ya tenías. ¿Se podría preguntar directo?", "That is two steps to get back a piece of data you already had. Could you ask directly?", Q("?")],
    ["Sí: Interactive Queries lee el state store. Con varias instancias, hay que preguntarle a la que tiene esa clave.", "Yes: Interactive Queries reads the state store. With several instances, you have to ask the one that has that key.", { ...chain([["cuenta", "count", "ok", "state store"], ["pantalla", "screen", "ok"]]), b2: null, b3: null, a1: null, a2: null, q: null }],
  ];
  D["streams-start"] = [3,
    ["Es como una obra: primero el plano, después la construcción, después se abre la puerta. Las piezas están mezcladas.", "It is like a building: first the plan, then the construction, then the door opens. The pieces are shuffled.", opts(["start()", "KafkaStreams", "build()", "StreamsBuilder", ["pasos", "steps"]], -1, 85, 48)],
    ["¿Cuál es el lápiz con el que se dibuja el plano? ¿Y qué se dibuja con él?", "Which is the pencil the plan is drawn with? And what is drawn with it?", Q(["¿con qué empezás?", "what do you start with?"])],
    ["¿Cuál termina el plano? ¿Quién necesita el plano terminado para existir?", "Which one finishes the plan? Who needs the finished plan to exist?", Q(["¿y quién va al final?", "and who goes last?"])],
    ["StreamsBuilder, los pasos, build(), que da la Topology, KafkaStreams y start().", "StreamsBuilder, the steps, build(), which gives the Topology, KafkaStreams and start().", { m3: B(20, 85, 110.4, 48, "StreamsBuilder", "ok", "1"), m4: B(142.4, 85, 110.4, 48, ["pasos", "steps"], "ok", "2"), m2: B(264.8, 85, 110.4, 48, "build()", "ok", "3"), m1: B(387.2, 85, 110.4, 48, "KafkaStreams", "ok", "4"), m0: B(509.6, 85, 110.4, 48, "start()", "ok", "5"), q: null }],
  ];
  D["branch"] = [2,
    ["Un flujo de pedidos: los grandes van a un lado, los chicos a otro.", "A stream of orders: the large ones go one way, the small ones another.", { a: B(40, 85, 160, 50, ["pedidos", "orders"]), b: B(420, 40, 180, 50, ["grandes", "large"]), c: B(420, 130, 180, 50, ["chicos", "small"]), x: A(205, 105, 413, 68), y: A(205, 115, 413, 152) }],
    ["Hay dos operaciones opuestas: una junta flujos en uno, y la otra los separa. En inglés, una es merge. ¿Y la contraria?", "There are two opposite operations: one brings streams together, and the other takes them apart. One is merge. And the opposite?", Q("merge ↔ ?", "hot", 210)],
    ["split(), con un branch() por cada condición.", "split(), with one branch() for each condition.", { n: X(300, 40, "split()", "ok"), b: B(420, 40, 180, 50, ["grandes", "large"], "ok", "branch()"), c: B(420, 130, 180, 50, ["chicos", "small"], "ok", "branch()"), q: null }],
  ];

  // The flashcards of Streams
  D["c-guarantee"] = card(chain([["leer", "read"], ["procesar", "process", "gold", ["¿cuántas veces?", "how many times?"]], ["escribir", "write"]], { y: 22, h: 48 }), ["at_least_once", "exactly_once_v2"], 0,
    ["Qué promete Kafka Streams sobre cada registro si algo se cae en el medio.", "What Kafka Streams promises about each record if something fails in the middle."],
    ["Una de las dos usa transacciones, y eso cuesta. El valor por defecto no te cobra lo que no pediste.", "One of the two uses transactions, and that has a cost. The default does not charge you for what you did not ask for."],
    ["at_least_once.", "at_least_once."]);
  D["c-commit"] = card(chain([["procesar", "process"], ["anotar", "note it", "gold", ["¿cada cuánto?", "how often?"]], ["procesar", "process"]], { y: 22, h: 48 }), ["100 ms", "1 s", "30 s", "5 min"], 2,
    ["Cada cuánto confirma Kafka Streams lo que avanzó.", "How often Kafka Streams commits its progress."],
    ["Si se puede repetir, no hay apuro. Con exactamente una vez, en cambio, los lectores esperan cada confirmación, y el valor baja muchísimo.", "If repeating is allowed, there is no hurry. With exactly once, readers wait for each commit instead, and the value drops a lot."],
    ["30000 ms. Con exactamente una vez, 100 ms.", "30000 ms. With exactly once, 100 ms."]);
  D["c-threads"] = [2,
    ["Cuántos hilos trabajan en una instancia. Las tareas se reparten entre ellos.", "How many threads work in one instance. The tasks are shared among them.", D["tasks-count"][1][2]],
    ["El valor por defecto no supone nada sobre tu máquina: es lo mínimo para que ande.", "The default assumes nothing about your machine: it is the least that makes it run.", Q("num.stream.threads = ?")],
    ["1.", "1.", Q("num.stream.threads = 1", "ok")],
  ];
  D["c-cache"] = card(chain([["cambios", "changes"], ["memoria", "cache", "gold", ["¿cuánta?", "how much?"]], ["salida", "output"]], { y: 22, h: 48 }), ["0", "1 MB", "10 MB", "1 GB"], 2,
    ["Cuánta memoria usa una instancia para juntar los cambios de cada clave antes de mandarlos.", "How much memory an instance uses to merge the changes of each key before it sends them."],
    ["Alcanza para muchas claves chicas, y no se nota en la memoria de un programa Java.", "It is enough for many small keys, and you do not notice it in the memory of a Java program."],
    ["10485760 bytes: 10 MB. Con 0 sale cada cambio.", "10485760 bytes: 10 MB. With 0 every change goes out."]);

  // Testing
  D["test-driver"] = [2,
    ["Probar una topología en un clúster pide brokers, tópicos y esperar a que algo aparezca.", "Testing a topology on a cluster takes brokers, topics and waiting for something to appear.", chain([["tópico", "topic", "dim"], ["topología", "topology"], ["tópico", "topic", "dim"]])],
    ["Pero lo que querés probar es solo la caja del medio. ¿Qué le pondrías en cada punta?", "But what you want to test is only the box in the middle. What would you put at each end?", { ...chain([["?", "?", "hot"], ["topología", "topology", "ok"], ["?", "?", "hot"]]) }],
    ["El propio test: mete registros y lee lo que sale, en memoria y sin broker. Es TopologyTestDriver.", "The test itself: it feeds records and reads what comes out, in memory and with no broker. That is TopologyTestDriver.", { ...chain([["entra", "in", "ok", "TestInputTopic"], ["topología", "topology", "ok"], ["sale", "out", "ok", "TestOutputTopic"]]) }],
  ];
  D["pipe-now"] = [2,
    ["Con un clúster, el test manda un registro y espera. No sabe cuándo va a salir el resultado: hay una red y un commit en el medio.", "With a cluster, the test sends a record and waits. It does not know when the result will come out: there is a network and a commit in between.", chain([[...TEST], ["red", "network", "dim"], ["resultado", "result", "gold", ["¿ya?", "now?"]]])],
    ["Con el driver todo pasa en el mismo hilo, uno detrás de otro. Cuando vuelve la llamada, ¿qué falta por hacer?", "With the driver everything happens in the same thread, one thing after another. When the call returns, what is left to do?", { ...chain([[...TEST, "hot", "pipeInput()"], ["resultado", "result", "hot", "?"]]), b2: null, a1: null }],
    ["Nada: el resultado ya está. No hace falta esperar ni reintentar.", "Nothing: the result is already there. No need to wait or to retry.", chain([[...TEST, "ok", "pipeInput()"], ["resultado", "result", "ok", ["ya está", "ready"]]])],
  ];
  D["test-artifact"] = [2,
    ["La biblioteca es kafka-streams, y va a producción con tu aplicación.", "The library is kafka-streams, and it goes to production with your application.", opts([["producción", "production", "", "kafka-streams"], ["solo para los tests", "only for the tests", "hot", "?"]], -1, 80, 56)],
    ["Las herramientas de prueba no tienen que viajar con ella. Van aparte, y el nombre lo dice: la misma biblioteca, más «utilidades de prueba» en inglés.", "The testing tools should not travel with it. They go apart, and the name says so: the same library, plus “test utilities”, in short.", Q("kafka-streams-?-?")],
    ["kafka-streams-test-utils. MockProducer y MockConsumer, en cambio, vienen en kafka-clients.", "kafka-streams-test-utils. MockProducer and MockConsumer, instead, come in kafka-clients.", Q("kafka-streams-test-utils", "ok")],
  ];
  D["wall-clock"] = [2,
    ["El driver tiene dos relojes. Uno avanza con la hora de los registros que metés.", "The driver has two clocks. One moves with the time of the records you feed.", opts([["tiempo del flujo", "stream time", "ok", ["lo mueven los registros", "moved by records"]], ["reloj de pared", "wall clock", "hot", "?"]], -1, 80, 56)],
    ["El otro es un reloj de juguete: no mira la hora de verdad, así que dormir el test no lo mueve. ¿Quién lo adelanta?", "The other is a toy clock: it does not look at the real time, so sleeping in the test does not move it. Who winds it on?", Q("?")],
    ["El test, a mano: advanceWallClockTime().", "The test, by hand: advanceWallClockTime().", { ...opts([["tiempo del flujo", "stream time", "", ["lo mueven los registros", "moved by records"]], ["reloj de pared", "wall clock", "", ["lo mueve el test", "moved by the test"]]], 1, 80, 56), ...Q("advanceWallClockTime()", "ok") }],
  ];
  D["mock-producer"] = [2,
    ["Tu código recibe un productor y le manda registros. En el test no hay broker, y querés saber qué mandó.", "Your code is given a producer and sends records to it. In the test there is no broker, and you want to know what it sent.", chain([["tu código", "your code"], ["productor", "producer", "gold", "?"], ["broker", "broker", "off"]])],
    ["Le das un doble que acepta todo y lo anota en una lista. ¿Cómo se llamaría un productor de mentira?", "You give it a double that accepts everything and notes it on a list. What would a make-believe producer be called?", Q("?")],
    ["MockProducer. Lo mandado queda en history(). No prueba la red, ni los permisos, ni que alguien lo haya guardado.", "MockProducer. What was sent stays in history(). It does not prove the network, nor the permissions, nor that anyone stored it.", { ...chain([["tu código", "your code"], ["productor", "producer", "ok", "MockProducer"], ["lista", "list", "ok", "history()"]]), q: null }],
  ];
  D["mock-consumer"] = [2,
    ["Un consumidor de verdad recibe tres cosas del clúster: qué particiones le tocan, dónde empiezan y qué hay adentro.", "A real consumer gets three things from the cluster: which partitions it has, where they start and what is in them.", opts([["qué particiones", "which partitions"], ["dónde empiezan", "where they start"], ["qué registros", "which records"]])],
    ["El de mentira no tiene clúster. ¿Quién le da esas tres cosas?", "The make-believe one has no cluster. Who gives it those three things?", Q("?")],
    ["El test: assign, los offsets de inicio y addRecord().", "The test: assign, the beginning offsets and addRecord().", { ...opts([["qué particiones", "which partitions", "ok", "assign()"], ["dónde empiezan", "where they start", "ok", "updateBeginningOffsets()"], ["qué registros", "which records", "ok", "addRecord()"]], -1, 80, 56), q: null }],
  ];
  D["real-broker"] = [2,
    ["Un doble contesta lo que el test le dijo que contestara.", "A double answers what the test told it to answer.", chain([[...TEST], ["un doble", "a double", "gold", ["repite lo que le dijiste", "repeats what you said"]]])],
    ["Querés saber qué hace Kafka cuando dos miembros se reparten particiones. ¿Le puede contestar alguien que solo repite?", "You want to know what Kafka does when two members share partitions. Can someone who only repeats answer that?", Q("?")],
    ["No: hace falta uno de verdad. Testcontainers levanta un broker en un contenedor, y lo tira al terminar.", "No: you need a real one. Testcontainers starts a broker in a container, and throws it away at the end.", { ...chain([[...TEST], ["Testcontainers", "Testcontainers", "ok", ["un broker real", "a real broker"]]]), q: null }],
  ];
  D["mock-registry"] = [2,
    ["El serializador necesita un registro de esquemas, y le das su dirección: http://registry:8081.", "The serializer needs a schema registry, and you give it the address: http://registry:8081.", chain([["serializador", "serializer"], ["registro", "registry", "dim", "http://…"]])],
    ["En un test no querés levantar otro servicio. ¿Y si la dirección misma dijera que es de mentira?", "In a test you do not want to start another service. What if the address itself said it is make-believe?", Q("schema.registry.url = ?://test")],
    ["mock://: los serializadores usan un registro en memoria, compartido por los que ponen el mismo nombre.", "mock://: the serializers use a registry in memory, shared by those that give the same name.", { ...chain([["serializador", "serializer"], ["registro", "registry", "ok", ["en memoria", "in memory"]]]), ...Q("schema.registry.url = mock://test", "ok") }],
  ];
  D["mock-context"] = [2,
    ["Un procesador trabaja con lo que le da su contexto: ahí manda lo que produce y ahí programa sus alarmas.", "A processor works with what its context gives it: there it forwards what it produces and there it schedules its alarms.", chain([["registro", "record"], ["procesador", "processor", "hot"], ["contexto", "context", "gold", "forward() · schedule()"]])],
    ["Querés probar solo el procesador, sin topología. ¿Qué pieza le cambiarías por una de mentira?", "You want to test only the processor, with no topology. Which piece would you swap for a make-believe one?", Q("?")],
    ["El contexto: MockProcessorContext guarda lo que mandó y lo que programó, y el test lo revisa.", "The context: MockProcessorContext keeps what it forwarded and what it scheduled, and the test checks it.", { ...chain([["registro", "record"], ["procesador", "processor", "ok"], ["contexto", "context", "ok", "MockProcessorContext"]]), q: null }],
  ];
  D["close-driver"] = [2,
    ["El driver abre state stores de verdad, en una carpeta del disco, y los deja tomados.", "The driver opens real state stores, in a folder on the disk, and keeps them locked.", chain([["test 1", "test 1"], ["carpeta", "folder", "gold", ["tomada", "locked"]]])],
    ["Termina el primer test sin despedirse. Empieza el segundo y quiere la misma carpeta. ¿Qué encuentra?", "The first test ends without saying goodbye. The second one starts and wants the same folder. What does it find?", { ...chain([["test 1", "test 1", "off"], ["carpeta", "folder", "bad", ["sigue tomada", "still locked"]], ["test 2", "test 2", "hot"]]), ...Q("?") }],
    ["Archivos ajenos y un candado. close() suelta los stores y limpia la carpeta.", "Someone else's files and a lock. close() releases the stores and cleans the folder.", { ...chain([["test 1", "test 1", "ok", "close()"], ["carpeta", "folder", "ok", ["limpia", "clean"]], ["test 2", "test 2", "ok"]]), q: null }],
  ];
  D["mock-txn"] = [2,
    ["Tu código abre una transacción, manda y confirma. Un productor de mentira ve pasar esas llamadas.", "Your code opens a transaction, sends and commits. A make-believe producer sees those calls go by.", chain([["begin", "begin"], ["send()", "send()"], ["commit", "commit"]])],
    ["Lo que querés saber es si tu código llegó a la última. ¿Quién la vio, sin ningún broker?", "What you want to know is whether your code got to the last one. Who saw it, with no broker?", Q("?")],
    ["El MockProducer: transactionCommitted(). Dice que lo llamaste, no que Kafka lo haya hecho atómico.", "MockProducer: transactionCommitted(). It says that you called it, not that Kafka made it atomic.", { ...chain([["begin", "begin", "ok"], ["send()", "send()", "ok"], ["commit", "commit", "ok"]]), ...Q("transactionCommitted() = true", "ok") }],
  ];
  D["compat-build"] = [2,
    ["Un esquema nuevo rompe a quien lee. Se puede descubrir en producción, o antes.", "A new schema breaks whoever reads. You can find out in production, or before.", chain([["cambio", "change", "gold"], ["build", "build"], ["producción", "production"]])],
    ["El registro ya tiene las versiones anteriores y sabe la regla. ¿En qué paso le preguntarías?", "The registry already has the earlier versions and knows the rule. At which step would you ask it?", { g: B(230, 150, 180, 44, ["registro de esquemas", "schema registry"], "hot"), y: A(320, 146, 320, 139, "hot") }],
    ["En el build: se le consulta la compatibilidad, por ejemplo con el plugin de Maven. Si no pasa, no se despliega.", "In the build: you ask it about compatibility, for example with the Maven plugin. If it does not pass, it is not deployed.", { ...chain([["cambio", "change", "gold"], ["build", "build", "ok", ["¿es compatible?", "is it compatible?"]], ["producción", "production", "ok"]]) }],
  ];
  D["unit-or-not"] = [2,
    ["Un test rápido corre en memoria. Le alcanza cuando lo que se prueba es tuyo: recibe algo y devuelve algo.", "A fast test runs in memory. That is enough when what you test is yours: it takes something and returns something.", opts([["código tuyo", "your code", "", ["en memoria", "in memory"]], ["comportamiento del broker", "behavior of the broker", "", ["un broker de verdad", "a real broker"]]], -1, 80, 56)],
    ["Con cada opción, preguntate quién la hace: ¿tu código, o Kafka?", "With each option, ask who does it: your code, or Kafka?", Q("?")],
    ["La lógica de una topología y un particionador propio son tuyos. Un rebalanceo y la replicación son de Kafka.", "The logic of a topology and a custom partitioner are yours. A rebalance and replication are Kafka's.", { ...opts([["topología · particionador", "topology · partitioner", "ok", ["en memoria", "in memory"]], ["rebalanceo · replicación", "rebalance · replication", "gold", ["un broker de verdad", "a real broker"]]], -1, 80, 56), q: null }],
  ];

  Object.assign(window.CARD_ANIM, { "processing.guarantee": "c-guarantee", "commit.interval.ms": "c-commit", "num.stream.threads": "c-threads", "num.standby.replicas": "standby", "statestore.cache.max.bytes": "c-cache" });
})();
