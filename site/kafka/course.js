// The Kafka course: its names, its exam, its counts, its parts and its storage keys. This is the one place that holds them.
// The main page reads this file too, so it holds no question and no text of the content. The shape is in docs/site-contract.md.
window.COURSE = {
  id: "kafka",
  open: true,
  name: "Apache Kafka",
  title: "Lag Zero CCDAK",
  tagline: ["casos, entrenamiento y exámenes para la CCDAK", "cases, training and exams for the CCDAK"],
  about: ["Seguí una venta de entradas por el libro de casos, entrená cada sección hasta dominarla y rendí contra el reloj.",
    "Follow a ticket sale through the casebook, train each section until you master it and sit the exam against the clock."],
  exam: {
    name: "Confluent Certified Developer for Apache Kafka", code: "CCDAK", topic: "ccdak",
    minutes: 90, questions: 60,
    // The pass line of this site, and what is known about the real one.
    line: 70,
    lineNote: ["Confluent no publica el puntaje de corte; el 70 % es un umbral propio, conservador.", "Confluent does not publish the passing score; 70% is this site's own, conservative threshold."],
    note: ["Confluent anuncia preguntas de opción múltiple, de emparejar y de ordenar listas. Las formas A y B traen los tres tipos; 60 preguntas es la cantidad habitual en los simulacros de práctica. Hacelos de un tirón y sin apuntes.",
      "Confluent announces multiple choice, matching and list order questions. Forms A and B include all three; 60 questions is the usual count in practice exams. Do them in one sitting and without notes."],
  },
  // n: name in Spanish. en: official name, in English. w: weight in the exam, in percent. mock: how many questions a random mock takes.
  sections: [
    { id: "A", n: "Desarrollo de aplicaciones", en: "Application Development", w: 28, mock: 17 },
    { id: "F", n: "Fundamentos", en: "Apache Kafka Fundamentals", w: 23, mock: 14 },
    { id: "C", n: "Kafka Connect", en: "Kafka Connect", w: 15, mock: 9 },
    { id: "O", n: "Observabilidad", en: "Application Observability", w: 13, mock: 8 },
    { id: "S", n: "Kafka Streams", en: "Kafka Streams", w: 12, mock: 7 },
    { id: "T", n: "Pruebas", en: "Application Testing", w: 8, mock: 5 },
  ],
  // The order of the parts is the order of the navigation, and the first one is where the course opens.
  parts: ["inicio", "casos", "entrenar", "simulacro", "repaso", "modelos", "fichas", "labs", "guia", "libro", "tiempo"],
  counts: { questions: 146, bySection: { A: 41, F: 30, C: 23, O: 19, S: 20, T: 13 }, flashcards: 47, cases: 17, forms: 2, exercises: 13, notes: 10, glossary: 45, checks: 51, kitFiles: 13, models: 9 },
  // The progress of the reader is under these keys: changing one loses it. "old" is the key under the earlier name of the site.
  keys: { state: "lagzero.v1", time: "lagzero.time.v1", old: "lagcero.v1" },
  // The course that teaches the subject, at its address that opens from a corporate network.
  prumathe: { url: "https://prumathe.andresdiegolanda.workers.dev/kafka-from-scratch/", open: true, name: ["Kafka desde cero", "Kafka from scratch"],
    lead: ["Para aprender Kafka desde la base, el curso de Prumathe:", "To learn Kafka from the ground up, the Prumathe course:"] },
  // Texts of a part that name the subject.
  casebook: ["casos de un teatro, de la boletería al banco.", "cases from one theatre, from the box office to the bank."],
  cards: { title: ["Fichas de valores por defecto", "Default value flashcards"], ask: ["¿Cuál es el valor por defecto? Tocá para ver.", "What is the default value? Tap to see."],
    source: ["Verificados contra la documentación de Kafka 4.3.1.", "Checked against the Kafka 4.3.1 documentation."] },
  book: ["Qué leer de Kafka Streams in Action, segunda edición (Bejeck, Manning, 2024) para cada sección, y dónde el libro no alcanza. Las preguntas y los modelos de este sitio salen de la documentación oficial de Apache Kafka 4.3.1.",
    "What to read from Kafka Streams in Action, second edition (Bejeck, Manning, 2024) for each section, and where the book falls short. The questions and models on this site come from the official Apache Kafka 4.3.1 documentation."],
  foot: ["Material propio de estudio, escrito desde la documentación oficial de Apache Kafka: 4.3.1 para las preguntas de Entrenar y las fichas, 4.1 para el libro de casos. No es material de Confluent ni reproduce preguntas del examen. Apache Kafka es marca de la Apache Software Foundation. El libro de casos, los laboratorios y las formas A y B son de Prumathe, © 2026 Andrés Landa, licencia MIT.",
    "Own study material, written from the official Apache Kafka documentation: 4.3.1 for the Train questions and the flashcards, 4.1 for the casebook. It is not Confluent material and does not reproduce exam questions. Apache Kafka is a trademark of the Apache Software Foundation. The casebook, the labs and forms A and B are from Prumathe, © 2026 Andrés Landa, MIT license."],
};
(window.COURSES = window.COURSES || []).push(window.COURSE);
