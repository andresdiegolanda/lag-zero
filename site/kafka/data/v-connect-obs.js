// The animations of Kafka Connect and of Observability. Their format is in anim.js.
(() => {
  const { B, L, R, A, X, tray, chain, opts, Q, H, card } = window.AK, D = window.ANIM;
  const CONN = ["connector", "connector"], CONV = ["converter", "converter"], TASK = ["tarea", "task"], DB = ["base de datos", "database"], CONS = ["consumidor", "consumer"], PROD = ["productor", "producer"], DEST = ["destino", "destination"];

  // Connect: what it is made of
  D["source-sink"] = [2,
    ["Kafka en el medio, una base de un lado y un depósito del otro. Los nombres se ponen mirando desde Kafka.", "Kafka in the middle, a database on one side and a warehouse on the other. The names are given from where Kafka stands.", chain([DB, ["Kafka", "Kafka", "gold"], ["depósito", "warehouse"]])],
    ["Una canilla trae agua y un desagüe se la lleva. En inglés, una es source y el otro es sink. ¿Cuál es cuál acá?", "A spring brings water and a drain takes it away. One is a source, the other is a sink. Which is which here?", { t0: X(200, 70, "?", "big hot"), t1: X(420, 70, "?", "big hot") }],
    ["El que trae datos a Kafka es source. El que los saca es sink.", "The one that brings data into Kafka is a source. The one that takes it out is a sink.", { t0: X(200, 70, "source", "ok"), t1: X(420, 70, "sink", "ok") }],
  ];
  D["connect-parts"] = [2,
    ["Cuatro piezas: una define qué copiar, otra lo copia, otra es el proceso donde corren, y la última traduce a bytes.", "Four pieces: one defines what to copy, another copies it, another is the process where they run, and the last one translates to bytes.", { w: L(20, 50, 600, 110), b0: B(40, 80, 160, 54, ["define qué", "defines what"]), b1: B(240, 80, 160, 54, ["mueve datos", "moves data"]), b2: B(440, 80, 160, 54, ["traduce", "translates"]) }],
    ["Pensá cuál es cada una antes de seguir: connector, tarea, Connect worker y converter.", "Work out which is which before you go on: connector, task, Connect worker and converter.", Q("?")],
    ["El Connect worker es el recuadro. Adentro, el connector define, la tarea mueve y el converter traduce.", "The Connect worker is the frame. Inside it, the connector defines, the task moves and the converter translates.", { n: X(320, 40, "Connect worker", "ok"), b0: B(40, 80, 160, 54, CONN, "ok", ["define qué", "defines what"]), b1: B(240, 80, 160, 54, TASK, "ok", ["mueve datos", "moves data"]), b2: B(440, 80, 160, 54, CONV, "ok", ["traduce", "translates"]), q: null }],
  ];
  const three = cls => ({ t0: B(230, 24, 200, 42, ["configuración", "configuration"], cls), t1: B(230, 80, 200, 42, ["posición en el origen", "position in the source"], cls), t2: B(230, 136, 200, 42, ["estado", "status"], cls) });
  D["connect-state"] = [3,
    ["Un Connect worker lleva sus apuntes: qué connectors tiene, por dónde va cada uno y cómo están.", "A Connect worker keeps its notes: which connectors it has, how far each one is and how they are.", { w1: B(20, 80, 150, 50, "Connect worker 1", "ok"), ...three("") }],
    ["Se cae. Otro tiene que seguir desde el mismo lugar.", "It goes down. Another one has to carry on from the same place.", { w1: B(20, 80, 150, 50, "Connect worker 1", "off"), w2: B(470, 80, 150, 50, "Connect worker 2", "hot") }],
    ["Si los apuntes estaban en su disco, se fueron con él. ¿Dónde los pondrías, para que cualquiera los lea?", "If the notes were on its disk, they went with it. Where would you put them, so that anyone can read them?", { ...three("bad"), ...Q("?", "hot", 210) }],
    ["En Kafka: tres tópicos internos. En modo standalone la posición queda en un archivo local.", "In Kafka: three internal topics. In standalone mode the position stays in a local file.", { ...three("ok"), w2: B(470, 80, 150, 50, "Connect worker 2", "ok", ["sigue", "carries on"]), ...Q(["tres tópicos de Kafka", "three Kafka topics"], "ok", 210) }],
  ];
  D["connect-topics"] = [2,
    ["Un clúster de Connect anota tres cosas: qué le pidieron, hasta dónde leyó y cómo está cada tarea.", "A Connect cluster notes three things: what it was asked for, how far it has read and how each task is.", three("")],
    ["Hay un ajuste para el tópico de cada una, y los tres terminan igual: .storage.topic. ¿Qué palabra va adelante de cada uno?", "There is a setting for the topic of each one, and all three end the same way: .storage.topic. Which word goes before each?", Q("? .storage.topic", "hot", 210)],
    ["config, offset y status. Los schemas no son de Connect: son del schema registry.", "config, offset and status. Schemas do not belong to Connect: they belong to the schema registry.", { t0: B(230, 24, 200, 42, "config.storage.topic", "ok"), t1: B(230, 80, 200, 42, "offset.storage.topic", "ok"), t2: B(230, 136, 200, 42, "status.storage.topic", "ok"), q: null }],
  ];
  D["connect-failover"] = [3,
    ["Tres tareas repartidas entre dos Connect workers. Los apuntes de cada una están en Kafka.", "Three tasks shared between two Connect workers. The notes of each one are in Kafka.", { w1: L(30, 40, 270, 80), w2: L(340, 40, 270, 80), n1: X(165, 30, "Connect worker 1"), n2: X(475, 30, "Connect worker 2"), t0: R(45, 67, ["tarea 0", "task 0"], "hot", 75), t1: R(125, 67, ["tarea 1", "task 1"], "hot", 75), t2: R(355, 67, ["tarea 2", "task 2"], "", 75), k: B(230, 150, 180, 44, ["apuntes en Kafka", "notes in Kafka"], "gold") }],
    ["Se cae el Connect worker 1.", "Connect worker 1 goes down.", { w1: L(30, 40, 270, 80, "bad"), n1: X(165, 30, ["Connect worker 1, caído", "Connect worker 1, down"], "bad"), t0: R(45, 67, ["tarea 0", "task 0"], "bad", 75), t1: R(125, 67, ["tarea 1", "task 1"], "bad", 75) }],
    ["El otro sigue vivo, y puede leer los apuntes. ¿Hace falta que alguien haga algo?", "The other is alive, and can read the notes. Does anyone have to do anything?", { q: X(560, 175, "?", "big hot") }],
    ["No. El grupo nota la caída y le pasa las tareas, que siguen desde donde estaban.", "No. The group notices the failure and hands it the tasks, which carry on where they were.", { t0: R(435, 67, ["tarea 0", "task 0"], "ok", 75), t1: R(515, 67, ["tarea 1", "task 1"], "ok", 75), q: null }],
  ];
  D["config-topic"] = [3,
    ["Las órdenes a Connect se guardan una detrás de otra: prender, cambiar, apagar.", "The orders to Connect are kept one after another: turn on, change, turn off.", tray("r", 80, [["prender", "on"], ["cambiar", "change"], ["apagar", "off"]], { w: 100 })],
    ["Si estuvieran en dos particiones, nadie sabría si «prender» vino antes o después de «apagar».", "If they were in two partitions, nobody would know whether “on” came before or after “off”.", { lr: null, r0: R(120, 60, ["prender", "on"], "bad", 100), r1: R(230, 60, ["cambiar", "change"], "", 100), r2: R(120, 120, ["apagar", "off"], "bad", 100), ln: L(110, 50, 420, 46), lm: L(110, 110, 420, 46) }],
    ["Y de cada connector solo importa la última orden. ¿Cuántas particiones le pondrías, y qué limpieza?", "And for each connector only the last order matters. How many partitions would you give it, and which cleanup?", Q("?")],
    ["Una sola, compactada y con copias.", "A single one, compacted and replicated.", { ln: L(110, 80, 420, 46, "ok"), lm: null, r0: R(120, 90, ["prender", "on"], "", 100), r1: R(225, 90, ["cambiar", "change"], "", 100), r2: R(330, 90, ["apagar", "off"], "ok", 100), ...Q(["1 partición · compact", "1 partition · compact"], "ok") }],
  ];
  D["connect-cluster"] = [2,
    ["Varios consumidores se encuentran porque llevan el mismo group.id. Nadie los presenta.", "Several consumers find each other because they carry the same group.id. Nobody introduces them.", chain([[...CONS, "", "group.id = A"], ["Kafka", "Kafka", "gold", ["coordina", "coordinates"]], [...CONS, "", "group.id = A"]])],
    ["Los Connect workers usan ese mismo mecanismo. Y además comparten apuntes. ¿Qué tienen que tener igual?", "Connect workers use that same mechanism. And they share notes too. What do they need to have the same?", { ...chain([["Connect worker 1", "Connect worker 1", "hot"], ["Kafka", "Kafka", "gold"], ["Connect worker 2", "Connect worker 2", "hot"]]), ...Q("?") }],
    ["El group.id y los tres tópicos internos. No hay ningún nodo maestro.", "The group.id and the three internal topics. There is no master node.", { ...chain([["Connect worker 1", "Connect worker 1", "ok", "group.id = X"], ["Kafka", "Kafka", "gold", ["3 tópicos", "3 topics"]], ["Connect worker 2", "Connect worker 2", "ok", "group.id = X"]]), q: null }],
  ];
  const tasks = (n, cls) => Object.fromEntries([0, 1, 2, 3].map(i => ["t" + i, B(380, 14 + i * 48, 200, 40, i < n ? ["tarea " + i, "task " + i] : ["lugar libre", "free slot"], i < n ? cls : "off")]));
  D["tasks-max"] = [3,
    ["El connector tiene permiso para cuatro tareas: tasks.max=4.", "The connector is allowed four tasks: tasks.max=4.", { c: B(40, 80, 200, 54, CONN, "", "tasks.max = 4"), ...tasks(0, "") }],
    ["Si lee cuatro tablas, puede dar una a cada tarea.", "If it reads four tables, it can give one to each task.", { ...tasks(4, "ok"), h: X(140, 60, ["cuatro tablas", "four tables"], "") }],
    ["Pero este lee un solo cuaderno, y no se puede leer entre varios. ¿Cuántas tareas va a crear?", "But this one reads a single notebook, and it cannot be read by several at once. How many tasks will it create?", { ...tasks(0, ""), h: X(140, 60, ["un solo cuaderno", "a single notebook"], "gold"), q: X(140, 175, "?", "big hot") }],
    ["Una. tasks.max es un tope: el connector crea las que puede repartir. En un sink, el otro tope son las particiones que lee.", "One. tasks.max is a ceiling: the connector creates as many as it can share out. In a sink, the other ceiling is the partitions it reads.", { ...tasks(1, "ok"), q: X(140, 175, ["un máximo, no una orden", "a maximum, not an order"], "ok") }],
  ];
  D["converter"] = [3,
    ["El connector sabe hablar con la base. Kafka solo guarda bytes.", "The connector knows how to talk to the database. Kafka only stores bytes.", { ...chain([DB, CONN, ["Kafka", "Kafka", "gold", "bytes"]]) }],
    ["En el medio, Connect tiene los datos en un formato propio, con campos y tipos.", "In between, Connect holds the data in a format of its own, with fields and types.", { ...chain([DB, CONN, ["?", "?", "hot"], ["Kafka", "Kafka", "gold", "bytes"]]) }],
    ["Falta alguien que pase de ese formato a bytes, y al revés del otro lado. ¿Qué trabajo es ese?", "Someone is missing to go from that format to bytes, and back on the other side. What job is that?", Q(["campos ↔ bytes", "fields ↔ bytes"])],
    ["El del converter: JSON, Avro, Protobuf. Se elige con key.converter y value.converter.", "The converter's: JSON, Avro, Protobuf. You choose it with key.converter and value.converter.", { ...chain([DB, CONN, [...CONV, "ok"], ["Kafka", "Kafka", "gold", "bytes"]]), ...Q("key.converter · value.converter", "ok") }],
    ["En un source, el orden es: leer, transformar, convertir, escribir. Si lee con un converter distinto del que escribió, falla acá.", "In a source, the order is: read, transform, convert, write. If it reads with a converter other than the one that wrote, this is where it fails.", { ...chain([["leer", "read"], ["transformar", "transform"], ["convertir", "convert", "ok"], ["Kafka", "Kafka", "gold", "bytes"]]) }],
  ];
  D["json-no-schema"] = [2,
    ["Llega un JSON pelado: id 7, precio 12. Hay que guardarlo en una tabla con columnas.", "A bare JSON arrives: id 7, price 12. It has to go into a table with columns.", { j: B(40, 80, 220, 60, '{"id":7,"price":12}', "gold", "JSON"), t: B(400, 80, 200, 60, ["tabla", "table"], "", ["¿qué tipo?", "which type?"]), x: A(265, 110, 393, 110) }],
    ["¿El 12 es un entero, un decimal, un texto? ¿Puede faltar? El JSON no lo dice. ¿Dónde tendría que estar escrito?", "Is 12 an integer, a decimal, a text? Can it be missing? The JSON does not say. Where would it have to be written?", Q("?")],
    ["En un schema que viaje con el dato: el JSON con su sobre (schemas.enable=true), o un formato como Avro.", "In a schema that travels with the data: JSON with its envelope (schemas.enable=true), or a format such as Avro.", { j: B(40, 80, 220, 60, '{"schema":…,"payload":…}', "ok", ["con schema", "with its schema"]), t: B(400, 80, 200, 60, ["tabla", "table"], "ok", "INT · DECIMAL"), q: null }],
  ];

  // Transforms
  D["smt"] = [2,
    ["Una cinta con un operario. Ve una pieza por vez y no se acuerda de la anterior.", "A conveyor with one operator. It sees one piece at a time and does not remember the one before.", { ...tray("r", 40, ["r1", "r2", "r3|r3|hot", "r4"], { w: 70 }), o: B(200, 120, 170, 50, ["operario", "operator"], "gold", ["sin memoria", "no memory"]) }],
    ["¿Podría cambiarle el nombre a un campo? ¿Y tapar un número de tarjeta? ¿Y sumar los pedidos del día?", "Could it rename a field? And hide a card number? And add up the orders of the day?", Q("?", "hot", 205)],
    ["Lo primero y lo segundo, sí. Sumar pide memoria: eso es para Kafka Streams.", "The first two, yes. Adding up needs memory: that is for Kafka Streams.", { o: B(200, 120, 170, 50, ["un SMT", "an SMT"], "ok", ["un registro por vez", "one record at a time"]), q: null }],
  ];
  D["router"] = [2,
    ["Un registro va al tópico db1.sales. Lo querés en sales: cambiar la dirección, sin abrir el paquete.", "A record goes to the topic db1.sales. You want it in sales: change the address, without opening the parcel.", chain([["registro", "record"], ["db1.sales", "db1.sales", "bad"], ["sales", "sales", "gold", ["lo que querés", "what you want"]]])],
    ["Los nombres de los SMT dicen lo que hacen. Uno pasa un valor a la clave, otro agrega un campo, otro tapa. ¿Cuál manda a otra dirección, según un patrón de texto?", "The names of SMTs say what they do. One turns a value into the key, another inserts a field, another masks. Which one sends to another address, by a text pattern?", Q("?")],
    ["RegexRouter: Regex, por el patrón; Router, por la ruta.", "RegexRouter: Regex, for the pattern; Router, for the route.", { ...chain([["registro", "record"], ["RegexRouter", "RegexRouter", "ok"], ["sales", "sales", "ok"]]), q: null }],
  ];
  D["predicate"] = [2,
    ["Pasan tres registros, y uno es un tombstone. El cambio tiene que tocar solo a ese.", "Three records go by, and one is a tombstone. The change has to touch only that one.", { ...tray("r", 40, ["r1", "null||gold", "r3"], { w: 90 }), o: B(230, 125, 180, 50, "SMT", "") }],
    ["Se le puede poner un portero que hace una pregunta de sí o no. ¿Qué preguntaría?", "You can give it a doorkeeper that asks a yes or no question. What would it ask?", { p: B(30, 125, 160, 50, ["portero", "doorkeeper"], "hot", ["¿sí o no?", "yes or no?"]) }],
    ["«¿Sos un tombstone?». Eso es un predicado: RecordIsTombstone. Con negate se da vuelta.", "“Are you a tombstone?”. That is a predicate: RecordIsTombstone. With negate it is turned round.", { p: B(30, 125, 160, 50, ["predicado", "predicate"], "ok", "RecordIsTombstone"), r0: R(70, 50, "r1", "dim", 90), r2: R(260, 50, "r3", "dim", 90), r1: R(165, 50, "null", "ok", 90) }],
  ];

  // Errors
  D["one-bad"] = [2,
    ["Una tarea copia registros. El tercero viene roto y no se puede convertir.", "A task copies records. The third one is broken and cannot be converted.", { ...tray("r", 40, ["r1||ok", "r2||ok", "✗||bad", "r4", "r5"], { w: 70 }), t: B(230, 125, 180, 50, TASK) }],
    ["Podría saltearlo y seguir, pero nadie se enteraría de que falta uno. Si nadie configuró nada, Connect prefiere lo prudente. ¿Qué hace?", "It could skip it and go on, but nobody would know one is missing. With nothing configured, Connect prefers caution. What does it do?", Q("?", "hot", 205)],
    ["Se detiene: errors.tolerance vale none, y la tarea queda en FAILED.", "It stops: errors.tolerance is none, and the task ends in FAILED.", { t: B(230, 125, 180, 50, TASK, "bad", "FAILED"), q: null }],
    ["Con all lo saltea y sigue. Entonces hace falta guardar lo salteado en algún lado.", "With all it skips it and goes on. Then what was skipped has to be kept somewhere.", { t: B(230, 125, 180, 50, TASK, "ok", "errors.tolerance = all"), r3: R(295, 50, "r4", "ok", 70), r4: R(370, 50, "r5", "ok", 70) }],
  ];
  D["dlq-side"] = [2,
    ["Una dead letter queue es un tópico donde se aparta un registro de Kafka que no se pudo entregar.", "A dead letter queue is a topic where a Kafka record that could not be delivered is set aside.", { ...chain([["origen", "source"], ["Kafka", "Kafka", "gold"], DEST], { y: 60 }), d: B(230, 150, 180, 44, "dead letter queue", "hot") }],
    ["Mirá los dos tramos. ¿En cuál de los dos lo que falla ya es un registro de Kafka?", "Look at the two stretches. In which of the two is the thing that fails already a Kafka record?", { t0: X(210, 45, ["¿este?", "this one?"], "hot"), t1: X(430, 45, ["¿o este?", "or this one?"], "hot") }],
    ["En el segundo: el del sink. En un source, lo que falla todavía no llegó a Kafka.", "In the second: the sink's. In a source, what fails has not reached Kafka yet.", { t0: X(210, 45, "source", "dim"), t1: X(430, 45, "sink", "ok"), d: B(230, 150, 180, 44, "dead letter queue", "ok") }],
  ];
  D["dlq-why"] = [2,
    ["En la caja de los que no se entregaron hay un paquete. Nadie anotó por qué está ahí.", "In the box of undelivered parcels there is one. Nobody wrote down why it is there.", { ...tray("r", 70, ["?||bad"], { w: 90 }), n: X(320, 60, "dead letter queue", "hot") }],
    ["Se le puede pegar una nota sin tocar ni la clave ni el valor. ¿Qué parte de un registro sirve para eso?", "You can stick a note on it without touching the key or the value. Which part of a record is good for that?", Q("?")],
    ["Los headers: tópico, partición y offset de origen, la etapa que falló y la excepción. Se piden con context.headers.enable=true.", "The headers: original topic, partition and offset, the stage that failed and the exception. You ask for them with context.headers.enable=true.", { r0: R(70, 80, ["registro", "record"], "ok", 90), r1: R(165, 80, ["tópico, partición, offset", "topic, partition, offset"], "gold", 200), r2: R(370, 80, ["etapa y excepción", "stage and exception"], "gold", 180), q: null }],
  ];

  // The REST interface
  D["rest-put"] = [2,
    ["En HTTP hay dos verbos parecidos. Uno dice «creá uno nuevo». El otro dice «dejalo así».", "HTTP has two similar verbs. One says “create a new one”. The other says “leave it like this”.", opts([["creá uno", "create one"], ["dejalo así", "leave it like this"]])],
    ["Mandás dos veces lo mismo. ¿Con cuál da igual, y con cuál la segunda vez se queja de que ya existe?", "You send the same thing twice. With which does it make no difference, and with which does the second one complain that it already exists?", Q("?")],
    ["PUT sobre /connectors/{name}/config crea o actualiza. POST sobre /connectors solo crea.", "PUT on /connectors/{name}/config creates or updates. POST on /connectors only creates.", { ...opts([["creá uno", "create one", "", "POST /connectors"], ["dejalo así", "leave it like this", "", "PUT /connectors/{name}/config"]], 1, 80, 56), q: null }],
  ];
  D["port-8083"] = [2,
    ["Tres vecinos con sus puertas de siempre. El broker está en la 9092; el schema registry, en la 8081.", "Three neighbours with their usual doors. The broker is at 9092; the schema registry, at 8081.", opts([["broker", "broker", "", "9092"], ["schema registry", "schema registry", "", "8081"], ["Connect", "Connect", "hot", "?"]], -1, 80, 56)],
    ["Connect vive dos puertas más allá del registro.", "Connect lives two doors past the registry.", Q("8081 + 2")],
    ["8083.", "8083.", { ...opts([["broker", "broker", "", "9092"], ["schema registry", "schema registry", "", "8081"], ["Connect", "Connect", "", "8083"]], 2, 80, 56), q: null }],
  ];
  D["pause-stop"] = [2,
    ["Un local puede cerrar de dos maneras. Una: baja la persiana, con todos adentro y las luces prendidas.", "A shop can close in two ways. One: the shutter goes down, with everyone inside and the lights on.", { a: B(60, 70, 240, 70, ["persiana baja", "shutter down"], "gold", ["todos adentro", "everyone inside"]) }],
    ["La otra: manda a todos a su casa y apaga las luces. ¿Cuál libera algo? ¿Cuál se llama pausa?", "The other: it sends everyone home and turns off the lights. Which one frees anything? Which one is called a pause?", { b: B(340, 70, 240, 70, ["a casa", "sent home"], "dim", ["luces apagadas", "lights off"]), ...Q("?") }],
    ["Pausar deja las tareas y sus recursos. Detener las cierra y los libera.", "Pause keeps the tasks and their resources. Stop shuts them down and releases them.", { a: B(60, 70, 240, 70, "PUT /pause", "gold", ["las tareas siguen ahí", "the tasks are still there"]), b: B(340, 70, 240, 70, "PUT /stop", "ok", ["las tareas se cierran", "the tasks are shut down"]), q: null }],
  ];
  D["restart-task"] = [2,
    ["La base se cayó, y la tarea quedó en FAILED. Un rato después la base vuelve.", "The database went down, and the task ended in FAILED. A while later the database is back.", chain([[...DB, "ok", ["volvió", "back"]], [...TASK, "bad", "FAILED"], ["Kafka", "Kafka"]])],
    ["Nadie le avisa a la tarea. Y Connect no vuelve a probar por su cuenta. ¿Qué falta?", "Nobody tells the task. And Connect does not try again on its own. What is missing?", Q("?")],
    ["Que alguien la reinicie: POST /connectors/{name}/tasks/{id}/restart.", "Someone has to restart it: POST /connectors/{name}/tasks/{id}/restart.", { ...chain([[...DB, "ok"], [...TASK, "ok", "RUNNING"], ["Kafka", "Kafka"]]), ...Q("POST …/tasks/{id}/restart", "ok") }],
  ];
  D["sink-offsets"] = [2,
    ["Un sink lee de un tópico y escribe afuera. Mirá solo su lado izquierdo: lee registros de Kafka, uno tras otro.", "A sink reads from a topic and writes outside. Look only at its left side: it reads Kafka records, one after another.", chain([["tópico", "topic", "gold"], ["sink", "sink", "hot", ["lee", "reads"]], DEST])],
    ["Eso ya tiene un nombre en Kafka, y ya tiene un lugar donde anotar por dónde va. ¿Cuál?", "That already has a name in Kafka, and already has a place to note how far it is. Which one?", Q("?")],
    ["Es un consumidor, con su grupo: connect- y el nombre. Anota en __consumer_offsets.", "It is a consumer, with its group: connect- and the name. It notes in __consumer_offsets.", { ...chain([["tópico", "topic", "gold"], ["sink", "sink", "ok", ["un consumidor", "a consumer"]], DEST]), ...Q("__consumer_offsets", "ok") }],
    ["La posición de un source es otra cosa: un lugar del sistema de afuera. Va en offset.storage.topic.", "The position of a source is another thing: a place in the outside system. It goes in offset.storage.topic.", Q("source → offset.storage.topic", "gold")],
  ];
  D["source-eos"] = [2,
    ["Un source escribe el registro y después anota por dónde va. Se cae en el medio, y al volver escribe lo mismo otra vez.", "A source writes the record and then notes how far it is. It crashes in between, and when it comes back it writes the same again.", chain([["origen", "source"], ["registro", "record", "ok"], ["posición", "position", "bad", ["sin anotar", "not noted"]]])],
    ["Las dos cosas van a Kafka, así que una transacción las puede unir. ¿Quién tendría que abrirla: el connector, o el proceso que lo corre?", "Both things go to Kafka, so a transaction can join them. Who should open it: the connector, or the process that runs it?", Q("?")],
    ["El Connect worker, en modo distribuido: exactly.once.source.support=enabled. El connector lo tiene que soportar.", "The Connect worker, in distributed mode: exactly.once.source.support=enabled. The connector has to support it.", { ...chain([["origen", "source"], ["registro", "record", "ok"], ["posición", "position", "ok"]]), w: L(222, 66, 408, 82, "ok"), ...Q("exactly.once.source.support = enabled", "ok") }],
  ];
  D["cdc-log"] = [3,
    ["Cada minuto alguien le pregunta a la tabla: «¿qué cambió?».", "Every minute someone asks the table: “what changed?”.", { ...chain([["12:00", "12:00", "", ["pregunta", "asks"]], ["12:01", "12:01", "", ["pregunta", "asks"]]]) }],
    ["Entre una pregunta y otra, un pedido se creó y se borró. Nadie lo vio.", "Between one question and the next, an order was created and deleted. Nobody saw it.", { n: X(320, 70, ["se creó y se borró", "created and deleted"], "bad") }],
    ["La base ya lleva un cuaderno donde escribe cada cambio, en orden, para recuperarse si se cae. ¿Qué leerías?", "The database already keeps a notebook where it writes each change, in order, to recover if it fails. What would you read?", Q("?")],
    ["Ese log de transacciones. Sale un evento por cada cambio, borrados incluidos.", "That transaction log. One event comes out for each change, deletions included.", { b0: null, b1: null, a0: null, n: null, ...tray("r", 80, [["crear", "insert", "ok"], ["cambiar", "update", "ok"], ["borrar", "delete", "ok"]], { w: 110 }), ...Q(["el log de la base", "the database log"], "ok") }],
  ];
  D["plugin-path"] = [2,
    ["Dos connectors usan la misma biblioteca, en versiones que no se llevan bien. Si comparten cuarto, uno rompe al otro.", "Two connectors use the same library, in versions that do not get along. If they share a room, one breaks the other.", { l: L(130, 60, 380, 80, "bad"), a: B(150, 75, 160, 50, [CONN[0] + " A", CONN[1] + " A"], "", "lib 1.0"), b: B(330, 75, 160, 50, [CONN[0] + " B", CONN[1] + " B"], "", "lib 2.0") }],
    ["Entonces cada uno tiene su cuarto. ¿Cómo sabe el Connect worker dónde están los cuartos?", "So each one has its own room. How does the Connect worker know where the rooms are?", { l: L(60, 60, 240, 80, "ok"), l2: L(340, 60, 240, 80, "ok"), a: B(100, 75, 160, 50, [CONN[0] + " A", CONN[1] + " A"], "", "lib 1.0"), b: B(380, 75, 160, 50, [CONN[0] + " B", CONN[1] + " B"], "", "lib 2.0"), ...Q("?") }],
    ["Con plugin.path: la lista de carpetas. Carga cada plugin aparte, con sus propias dependencias. Cada Connect worker tiene que tenerlos.", "With plugin.path: the list of folders. It loads each plugin on its own, with its own dependencies. Every Connect worker has to have them.", Q("plugin.path = /plugins", "ok")],
  ];

  // Observability: lag
  const lagpic = { ...tray("r", 70, ["20", "21", "22", "23", "24", "25"]), k: X(147, 60, ["señalador", "bookmark"], "hot"), f: X(445, 98, ["final: 26", "end: 26"], "gold") };
  D["lag-def"] = [2,
    ["El log va a escribir en el 26. El grupo confirmó el 21: es lo próximo que va a leer.", "The log is about to write at 26. The group committed 21: it is the next thing it will read.", lagpic],
    ["¿Con qué cuenta medirías qué tan atrás está? Fijate que no hace falta ningún reloj.", "Which sum would measure how far behind it is? Notice that you need no clock.", { ...tray("r", 70, ["20", "21||hot", "22||hot", "23||hot", "24||hot", "25||hot"]), ...Q("?") }],
    ["Final menos confirmado: 26 − 21 = 5. Son posiciones, no segundos ni pedidos.", "End minus committed: 26 − 21 = 5. They are positions, not seconds or orders.", Q("26 − 21 = 5", "ok")],
  ];
  D["metric-max-lag"] = [2,
    ["Un consumidor tiene tres particiones, cada una con su atraso.", "A consumer has three partitions, each one with its own delay.", opts([["P0", "P0", "", "lag 2"], ["P1", "P1", "", "lag 9"], ["P2", "P2", "", "lag 4"]], -1, 70, 56)],
    ["Una alarma necesita un solo número: el peor. En una métrica se lee primero qué mide y después cómo lo resume. ¿Cómo se llamaría?", "An alarm needs a single number: the worst. In a metric you read first what it measures and then how it sums it up. What would its name be?", Q("records-?-?")],
    ["records-lag-max: acá, 9.", "records-lag-max: here, 9.", { ...opts([["P0", "P0", "", "lag 2"], ["P1", "P1", "", "lag 9"], ["P2", "P2", "", "lag 4"]], 1, 70, 56), ...Q("records-lag-max = 9", "ok") }],
  ];
  const flow = (a, b, c, l) => chain([[a[0], a[1], "", a[2]], ["log", "log", l ? "bad" : "ok", l || ""], [b[0], b[1], c, b[2]]]);
  D["lag-grows"] = [3,
    ["Entran 100 registros por segundo y salen 80. Cada segundo quedan 20 más.", "100 records per second come in and 80 go out. Each second 20 more are left.", flow([...PROD, "100/s"], [...CONS, "80/s"], "gold", "+20/s")],
    ["Hay cuatro particiones y dos consumidores. Entran dos más, y sale el doble.", "There are four partitions and two consumers. Two more join, and twice as much goes out.", { ...flow([...PROD, "100/s"], ["4 consumidores", "4 consumers", "160/s"], "ok", ""), ...Q(["4 particiones, 4 consumidores", "4 partitions, 4 consumers"], "ok") }],
    ["¿Y un quinto? ¿Y si ya estabas en cuatro? Pensá qué otra cosa puede hacer que salga más por segundo.", "And a fifth? And if you already had four? Think what else can make more go out per second.", Q("?")],
    ["Un quinto no recibe nada: el tope son las particiones. Desde ahí, se mira en qué se va el tiempo de cada registro, y se acelera eso.", "A fifth gets nothing: the partitions are the ceiling. From there, you look at where the time of each record goes, and speed that up.", Q(["hasta una por partición; después, más rápido", "up to one per partition; then, faster"], "ok")],
  ];

  // Observability: clients
  D["error-rate"] = [2,
    ["De cada cien envíos, tres se reintentaron y salieron bien, y uno no salió nunca.", "Out of a hundred sends, three were retried and went well, and one never got through.", opts([["salieron bien", "went well", "ok", "96"], ["otro intento", "another try", "gold", "3"], ["terminaron mal", "ended badly", "bad", "1"]], -1, 75, 56)],
    ["Cada grupo tiene su métrica, y las tres dicen record-algo-rate. ¿Qué palabra va en la de los que terminaron mal?", "Each group has its metric, and all three say record-something-rate. Which word goes in the one for those that ended badly?", Q("record-?-rate")],
    ["record-error-rate. La de los reintentos es record-retry-rate: avisa antes, cuando todavía no se perdió nada.", "record-error-rate. The one for retries is record-retry-rate: it warns earlier, when nothing is lost yet.", Q("record-error-rate", "bad")],
  ];
  D["retry-quiet"] = [2,
    ["Un envío falla, prueba de nuevo, falla, y al tercero sale. Para la métrica de errores, salió bien.", "A send fails, tries again, fails, and gets through on the third. For the error metric, it went well.", chain([["falla", "fails", "bad"], ["falla", "fails", "bad"], ["sale", "gets through", "ok"]])],
    ["Errores: cero. Reintentos: cada vez más. ¿Se perdió algo? ¿Y cuánto tardó cada registro?", "Errors: zero. Retries: more and more. Was anything lost? And how long did each record take?", { ...H(["errores 0 · reintentos ↑", "errors 0 · retries ↑"], "gold"), ...Q("?") }],
    ["No se perdió nada, pero todo tarda más. Es un aviso temprano: mirá la red, los líderes y la carga.", "Nothing was lost, but everything takes longer. It is an early warning: look at the network, the leaders and the load.", Q(["sin pérdidas, con más latencia", "no losses, more latency"], "ok")],
  ];
  D["buffer-why"] = [2,
    ["El productor tiene un tanque: por arriba entran los registros y por abajo salen al broker.", "The producer has a tank: records come in at the top and go out to the broker at the bottom.", chain([["entra", "in", "", "send()"], ["tanque", "tank", "", ["medio lleno", "half full"]], ["sale", "out", "", "broker"]])],
    ["El lugar libre está siempre cerca de cero. ¿Qué tiene que pasar entre lo que entra y lo que sale para que eso dure?", "The free room is always close to zero. What has to be true about what comes in and what goes out for that to last?", { ...chain([["entra", "in", "hot", "send()"], ["tanque", "tank", "bad", ["lleno", "full"]], ["sale", "out", "hot", "broker"]]), ...Q("buffer-available-bytes ≈ 0") }],
    ["Que entre más de lo que sale: la aplicación produce más rápido de lo que se puede mandar.", "More has to come in than goes out: the application produces faster than it can be sent.", Q(["entra > sale", "in > out"], "bad")],
  ];
  D["rebalance-loop"] = [3,
    ["El grupo reparte, uno sale, el grupo reparte de nuevo. Y otra vez.", "The group deals, one leaves, the group deals again. And once more.", chain([["reparto", "reshuffle", "gold"], ["sale", "leaves", "bad"], ["reparto", "reshuffle", "gold"], ["sale", "leaves", "bad"]])],
    ["El que sale no está muerto: manda sus heartbeats. Pero cuando quiere confirmar lo que hizo, le dicen que ya no es del grupo.", "The one that leaves is not dead: it sends its heartbeats. But when it wants to commit what it did, it is told it is no longer in the group.", H("CommitFailedException", "bad")],
    ["Está vivo, y vuelve tarde. ¿Qué estaba haciendo, entre un pedido de registros y el siguiente?", "It is alive, and it comes back late. What was it doing, between asking for records and asking again?", Q("?")],
    ["Procesando, más tiempo del que permite max.poll.interval.ms. Pedí menos registros por vez, o dale más plazo.", "Processing, for longer than max.poll.interval.ms allows. Ask for fewer records at a time, or give it a longer limit.", Q("poll() … poll() > max.poll.interval.ms", "ok")],
  ];
  D["jmx"] = [2,
    ["Un programa Java puede colgar sus indicadores en un tablero estándar. Los clientes y los brokers de Kafka usan ese.", "A Java program can hang its gauges on a standard board. Kafka clients and brokers use that one.", { t: L(140, 50, 360, 90), g0: B(155, 70, 100, 50, "lag", "", "5"), g1: B(270, 70, 100, 50, ["errores", "errors"], "", "0"), g2: B(385, 70, 100, 50, ["pedidos", "requests"], "", "120/s") }],
    ["Prometheus, Datadog y los demás mandan un agente a leerlo. ¿Cómo se llama ese tablero, que viene con Java?", "Prometheus, Datadog and the others send an agent to read it. What is that board called, which comes with Java?", { a: B(230, 160, 180, 40, ["agente", "agent"], "hot") }],
    ["JMX. Cada indicador es un MBean.", "JMX. Each gauge is an MBean.", { n: X(320, 40, "JMX MBeans", "ok"), t: L(140, 50, 360, 90, "ok") }],
  ];
  D["rate-total"] = [2,
    ["Un auto tiene dos números: el velocímetro, que sube y baja, y el cuentakilómetros, que solo sube.", "A car has two numbers: the speedometer, which goes up and down, and the odometer, which only goes up.", opts([["velocímetro", "speedometer", "", "80 km/h"], ["cuentakilómetros", "odometer", "", "41 230 km"]], -1, 75, 56)],
    ["records-consumed-rate es el velocímetro. ¿Cómo terminaría el nombre del que solo sube?", "records-consumed-rate is the speedometer. How would the name of the one that only goes up end?", Q("records-consumed-?")],
    ["En -total. Con el acumulado podés calcular tus propios promedios.", "With -total. From the cumulative one you can work out your own averages.", Q("records-consumed-total", "ok")],
  ];
  D["recording-level"] = [2,
    ["Un registro de actividad tiene niveles: con el normal ves lo importante; con el otro ves todo, y pesa más.", "An activity log has levels: with the normal one you see what matters; with the other you see everything, and it costs more.", opts([["lo importante", "what matters"], ["todo", "everything"]])],
    ["Las métricas tienen lo mismo, con los mismos nombres que un log. ¿Cuál vendría por defecto, y cuál pide el detalle?", "Metrics have the same, with the same names as a log. Which would be the default, and which asks for the detail?", Q("metrics.recording.level = ?")],
    ["info viene por defecto. debug agrega las métricas por nodo y por state store.", "info is the default. debug adds the metrics per node and per state store.", { ...opts([["lo importante", "what matters", "ok", ["info, por defecto", "info, the default"]], ["todo", "everything", "gold", "debug"]], -1, 80, 56), q: null }],
  ];
  D["client-id"] = [2,
    ["Tres copias de la aplicación. En el log del broker, las tres son una dirección y un puerto.", "Three copies of the application. In the log of the broker, all three are an address and a port.", opts(["10.0.0.7:51022", "10.0.0.7:51040", "10.0.0.9:40118"])],
    ["Una está pidiendo demasiado. ¿Qué te gustaría leer ahí en lugar de esos números?", "One of them is asking for too much. What would you like to read there instead of those numbers?", Q("?")],
    ["Un nombre: client.id. Sale en los logs, las métricas y las cuotas. No autentica ni arma grupos.", "A name: client.id. It shows in the logs, the metrics and the quotas. It does not authenticate or form groups.", { ...opts(["kitchen-1", "kitchen-2", "kitchen-3"]), ...Q("client.id", "ok") }],
  ];
  D["trace-header"] = [2,
    ["Un pedido pasa por tres servicios, y en cada salto es un registro distinto. Querés seguirlo de punta a punta.", "An order goes through three services, and on each hop it is a different record. You want to follow it from end to end.", chain([["tienda", "shop"], ["cobro", "billing"], ["envío", "shipping"]])],
    ["La clave decide la partición, y el valor es del negocio: esos no se tocan. ¿Dónde viajaría una etiqueta?", "The key decides the partition, and the value belongs to the business: those are not to be touched. Where would a label travel?", { ...H(["clave · valor · ?", "key · value · ?"], "hot"), ...Q("?") }],
    ["En los headers. Cada servicio copia la etiqueta en el registro que escribe.", "In the headers. Each service copies the label into the record it writes.", { ...chain([["tienda", "shop", "ok", "trace-id 7f"], ["cobro", "billing", "ok", "trace-id 7f"], ["envío", "shipping", "ok", "trace-id 7f"]]), ...H(["en los headers", "in the headers"], "ok"), q: null }],
  ];
  D["connector-status"] = [2,
    ["El connector dice que anda, y sin embargo faltan datos. Adentro tiene dos tareas.", "The connector says it is running, and yet data is missing. Inside it has two tasks.", { c: B(220, 30, 200, 50, CONN, "ok", "RUNNING"), t0: B(100, 125, 190, 50, ["tarea 0", "task 0"], "", "?"), t1: B(350, 125, 190, 50, ["tarea 1", "task 1"], "", "?") }],
    ["Las rutas dicen qué devuelven: /config, la configuración; /tasks, las tareas. ¿Cuál diría cómo está todo?", "The paths say what they return: /config, the configuration; /tasks, the tasks. Which one would say how everything is?", Q("GET /connectors/{name}/?", "hot", 210)],
    ["/status: el connector y cada tarea, con la traza de la que falló.", "/status: the connector and each task, with the trace of the one that failed.", { t0: B(100, 125, 190, 50, ["tarea 0", "task 0"], "ok", "RUNNING"), t1: B(350, 125, 190, 50, ["tarea 1", "task 1"], "bad", ["FAILED, con su traza", "FAILED, with its trace"]), ...Q("GET /connectors/{name}/status", "ok", 210) }],
  ];
  D["dropped"] = [2,
    ["La aplicación saltea lo que no puede leer y sigue. Está en verde, y nadie se queja.", "The application skips what it cannot read and goes on. It is green, and nobody complains.", { ...tray("r", 40, ["r1||ok", "✗||bad", "r3||ok", "✗||bad", "r5||ok"], { w: 70 }), a: B(230, 125, 180, 46, "Streams", "ok", "RUNNING") }],
    ["Dos registros no llegaron a ningún lado. ¿Qué indicador mirarías para enterarte? Tirar, en inglés, es drop.", "Two records did not get anywhere. Which gauge would you look at to find out? They were dropped.", Q("?", "hot", 205)],
    ["dropped-records-total: acá, 2. Saltear sin mirarla es perder datos sin saberlo.", "dropped-records-total: here, 2. Skipping without watching it is losing data without knowing.", Q("dropped-records-total = 2", "ok", 205)],
  ];
  D["replace-thread"] = [2,
    ["Una instancia con dos hilos. Uno muere por un error que nadie esperaba.", "An instance with two threads. One dies of an error nobody expected.", { i: L(120, 50, 400, 90), t0: B(140, 70, 170, 50, ["hilo 1", "thread 1"], "bad", ["murió", "died"]), t1: B(330, 70, 170, 50, ["hilo 2", "thread 2"], "ok") }],
    ["Se puede registrar a alguien que conteste qué hacer. Hay tres respuestas: apagar todo, apagar esta instancia, o una más suave. ¿Cuál sería?", "You can register someone to answer what to do. There are three answers: shut everything down, shut this instance down, or a gentler one. Which would it be?", Q("?")],
    ["REPLACE_THREAD: arranca otro hilo en su lugar, y la instancia sigue.", "REPLACE_THREAD: another thread starts in its place, and the instance goes on.", { t0: B(140, 70, 170, 50, ["hilo 3", "thread 3"], "ok", ["en su lugar", "in its place"]), ...Q("REPLACE_THREAD", "ok") }],
  ];

  // Observability: brokers
  const isr = (n, m) => Object.fromEntries([0, 1, 2].map(i => ["k" + i, B(70 + i * 175, 70, 150, 54, i ? ["follower " + i, "follower " + i] : ["líder", "leader"], i < n ? "ok" : "off", i < n ? ["al día", "up to date"] : ["atrasado", "behind"])]));
  D["under-replicated"] = [2,
    ["Una partición con tres copias. Si una se atrasa, la partición cuenta como subreplicada.", "A partition with three copies. If one falls behind, the partition counts as under-replicated.", { ...isr(2), ...H(["subreplicadas: 1", "under-replicated: 1"], "bad") }],
    ["En un clúster sano, ¿cuántas copias están atrasadas? ¿Cuántas particiones contaría entonces?", "In a healthy cluster, how many copies are behind? So how many partitions would it count?", { ...isr(3), ...H(["subreplicadas: ?", "under-replicated: ?"], "hot") }],
    ["Cero. Cualquier otro número que dure es una alarma.", "Zero. Any other number that lasts is an alarm.", H(["subreplicadas: 0", "under-replicated: 0"], "ok")],
  ];
  const ctrl = (a, b, c) => opts([["controlador 1", "controller 1", a ? "ok" : "", a], ["controlador 2", "controller 2", b ? "ok" : "", b], ["controlador 3", "controller 3", c ? "ok" : "", c]].map(x => [...x.slice(0, 3), String(x[3] ?? "")]), -1, 70, 56);
  D["one-controller"] = [2,
    ["Tres nodos pueden ser controladores, pero manda uno solo por vez. Cada uno informa 1 si es el que manda.", "Three nodes can be controllers, but only one is in charge at a time. Each one reports 1 if it is the one in charge.", opts([["controlador 1", "controller 1", "", "0"], ["controlador 2", "controller 2", "ok", "1"], ["controlador 3", "controller 3", "", "0"]], -1, 70, 56)],
    ["Se cae el que manda y toma otro su lugar. Sumá de nuevo. ¿Y qué querría decir una suma de cero, o de dos?", "The one in charge fails and another takes its place. Add up again. And what would a sum of zero, or of two, mean?", { ...opts([["controlador 1", "controller 1", "ok", "1"], ["controlador 2", "controller 2", "off", ["caído", "down"]], ["controlador 3", "controller 3", "", "0"]], -1, 70, 56), ...Q(["suma = ?", "sum = ?"]) }],
    ["Siempre 1. Con cero nadie elige líderes; con más de uno, hay dos que creen mandar.", "Always 1. With zero nobody elects leaders; with more than one, two of them think they are in charge.", Q(["suma = 1", "sum = 1"], "ok")],
  ];
  D["offline"] = [2,
    ["Se cae el líder de una partición, y toma su lugar una copia al día. Sigue funcionando, con una menos.", "The leader of a partition fails, and an up to date copy takes its place. It keeps working, with one fewer.", opts([["líder", "leader", "off", ["caído", "down"]], ["copia", "copy", "ok", ["líder nuevo", "new leader"]], ["copia", "copy", "ok"]], -1, 70, 56)],
    ["Ahora se caen todas. ¿A quién le escribe el productor? ¿De quién lee el consumidor?", "Now they all fail. Whom does the producer write to? Whom does the consumer read from?", { ...opts([["copia", "copy", "off"], ["copia", "copy", "off"], ["copia", "copy", "off"]], -1, 70, 56), ...Q("?") }],
    ["De nadie: sin líder no se lee ni se escribe. Eso cuenta OfflinePartitionsCount.", "Nobody: with no leader there is no reading and no writing. That is what OfflinePartitionsCount counts.", Q(["ni leer ni escribir", "no reading, no writing"], "bad")],
  ];
  D["under-min"] = [2,
    ["El tópico pide dos copias al día como mínimo, y queda una sola. Con acks=all se rechaza la escritura.", "The topic asks for at least two up to date copies, and only one is left. With acks=all the write is rejected.", { ...isr(1), ...H(["mínimo 2 · al día 1", "minimum 2 · up to date 1"], "bad") }],
    ["Hay una métrica que cuenta justo las particiones que están por debajo del min ISR. Armá el nombre con esas palabras, en inglés.", "One metric counts just the partitions that are under the minimum ISR. Build the name with those words.", Q("? PartitionCount")],
    ["UnderMinIsrPartitionCount.", "UnderMinIsrPartitionCount.", Q("UnderMinIsrPartitionCount", "ok")],
  ];

  Object.assign(window.CARD_ANIM, { "errors.tolerance": "one-bad", "Puerto de la API REST de Connect": "port-8083", "metrics.recording.level": "recording-level" });
})();
