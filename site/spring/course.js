// The Spring course: its names, its exam, its counts, its parts and its storage keys. This is the one place that holds them.
// The main page reads this file too. The shape is in docs/site-contract.md. The exam facts come from the two sources in data/guide.js.
window.COURSE = {
  id: "spring",
  // In preparation: the main page, the field guide and the home of the course say so. The bank and the two forms are whole: it becomes true once the owner decides on records 0008 and 0009 (T26), with T25.
  open: false,
  name: "Spring",
  title: "Lag Zero Spring",
  tagline: ["en preparación para el examen 2V0-72.22", "in preparation for exam 2V0-72.22"],
  about: ["Las seis secciones del examen, objetivo por objetivo: un banco para entrenar, dos exámenes de práctica y fichas.",
    "The six sections of the exam, objective by objective: a bank to train with, two practice exams and flashcards."],
  exam: {
    name: "Spring Professional Develop", code: "2V0-72.22", topic: "spring", minutes: 130, questions: 60, score: 300,
    // The pass line and the share of each section are choices of this site: records 0009 and 0008.
    line: 70,
    lineNote: ["El examen se aprueba con 300 puntos de un puntaje escalado, y Broadcom no publica a qué porcentaje equivalen. El 70 % es una línea de este sitio, no un dato del examen.",
      "The exam is passed with a scaled score of 300, and Broadcom does not publish what percentage that is. The 70% is a line of this site, not a fact of the exam."],
    note: ["El examen tiene preguntas de una sola respuesta y de varias, y acá están los dos tipos. Hacelos de un tirón y sin apuntes.",
      "The exam has questions with one right answer and with several, and both kinds are here. Do them in one sitting and without notes."],
    mockNote: ["Broadcom no publica cuánto pesa cada sección. Cuántas preguntas toma de cada una el simulacro es una elección de este sitio: va en proporción a los objetivos que la guía del examen le da a cada sección.",
      "Broadcom does not publish how much each section weighs. How many questions the mock takes from each one is a choice of this site: it goes in proportion to the objectives that the exam guide gives each section."],
  },
  // The exam guide gives no weight for a section, so there is no w here. mock: how many questions a random mock and each fixed form take.
  sections: [
    { id: "K", n: "Spring Core", en: "Spring Core", mock: 23 },
    { id: "D", n: "Gestión de datos", en: "Data Management", mock: 10 },
    { id: "M", n: "Spring MVC", en: "Spring MVC", mock: 6 },
    { id: "T", n: "Pruebas", en: "Testing", mock: 8 },
    { id: "S", n: "Seguridad", en: "Security", mock: 3 },
    { id: "B", n: "Spring Boot", en: "Spring Boot", mock: 10 },
  ],
  // The field guide goes first while the course is in preparation. When it opens, inicio goes first.
  parts: ["guia", "inicio", "entrenar", "simulacro", "repaso", "fichas", "tiempo"],
  // What there is today. forms: the fixed forms that are whole. unfinished: how much is written of the ones that are not.
  counts: { questions: 150, bySection: { K: 58, D: 24, M: 16, T: 21, S: 8, B: 23 }, flashcards: 50, forms: 2, objectives: 57 },
  // The plan of the bank: for each part of it, its section, the first and the last number of its questions, and the groups of objectives it covers.
  // The questions of the part "core-a" are in data/q-core-a.js, and their animations in data/v-core-a.js.
  bank: {
    "core-a": { s: "K", from: 1, to: 24, groups: ["1.1", "1.2", "1.3"] },
    "core-b": { s: "K", from: 25, to: 48, groups: ["1.4", "1.5"] },
    "core-c": { s: "K", from: 49, to: 58, groups: ["1.6"] },
    data: { s: "D", from: 1, to: 24, groups: ["2.1", "2.2", "2.3"] },
    mvc: { s: "M", from: 1, to: 16, groups: ["3.1", "3.2"] },
    testing: { s: "T", from: 1, to: 21, groups: ["4.1", "4.2"] },
    security: { s: "S", from: 1, to: 8, groups: ["5.1", "5.2", "5.3"] },
    boot: { s: "B", from: 1, to: 23, groups: ["6.1", "6.2", "6.3"] },
  },
  // The plan of the two fixed forms: for each part, its form, its places among the 60, how many questions of each section it owes, and the
  // objectives it spreads them over, at least one for each. The places go by the order of the questions in the file.
  // The questions of the part "form-a-1" are in data/q-form-a-1.js, and their animations in data/v-form-a-1.js.
  forms: {
    "form-a-1": { form: "A", from: 1, to: 12, owes: { K: 12 }, groups: ["1.1", "1.2", "1.3", "1.6.1", "1.6.2"] },
    "form-a-2": { form: "A", from: 13, to: 23, owes: { K: 11 }, groups: ["1.4", "1.5", "1.6.3", "1.6.4"] },
    "form-a-3": { form: "A", from: 24, to: 39, owes: { D: 10, M: 6 }, groups: ["2.1", "2.2", "2.3", "3.1", "3.2"] },
    "form-a-4": { form: "A", from: 40, to: 60, owes: { T: 8, S: 3, B: 10 }, groups: ["4.1", "4.2", "5.1", "5.2", "5.3", "6.1", "6.2", "6.3"] },
    "form-b-1": { form: "B", from: 1, to: 12, owes: { K: 12 }, groups: ["1.1", "1.2", "1.3", "1.6.1", "1.6.2"] },
    "form-b-2": { form: "B", from: 13, to: 23, owes: { K: 11 }, groups: ["1.4", "1.5", "1.6.3", "1.6.4"] },
    "form-b-3": { form: "B", from: 24, to: 39, owes: { D: 10, M: 6 }, groups: ["2.1", "2.2", "2.3", "3.1", "3.2"] },
    "form-b-4": { form: "B", from: 40, to: 60, owes: { T: 8, S: 3, B: 10 }, groups: ["4.1", "4.2", "5.1", "5.2", "5.3", "6.1", "6.2", "6.3"] },
  },
  keys: { state: "lagzero.spring.v1", time: "lagzero.spring.time.v1" },
  // The course that teaches the subject, at its address that opens from a corporate network.
  prumathe: { url: "https://prumathe.andresdiegolanda.workers.dev/spring-from-scratch/", open: true, name: ["Spring desde cero", "Spring from scratch"],
    lead: ["Para aprender Spring desde la base, el curso de Prumathe:", "To learn Spring from the ground up, the Prumathe course:"] },
  // Texts of a part that name the subject.
  cards: { title: ["Fichas para saber de memoria", "Flashcards to know by heart"], ask: ["¿Qué es, o cuánto vale? Tocá para ver.", "What is it, or what is its value? Tap to see."],
    source: ["Verificadas contra la documentación de Spring Framework 5.3, Spring Boot 2.5, Spring Data 2021.0 y Spring Security 5.5.", "Checked against the documentation of Spring Framework 5.3, Spring Boot 2.5, Spring Data 2021.0 and Spring Security 5.5."] },
  foot: ["Material propio de estudio, escrito desde la documentación oficial de Spring Framework 5.3, Spring Boot 2.5, Spring Data 2021.0 y Spring Security 5.5, las versiones del examen. No es material de Broadcom ni reproduce preguntas del examen.",
    "Own study material, written from the official documentation of Spring Framework 5.3, Spring Boot 2.5, Spring Data 2021.0 and Spring Security 5.5, the versions of the exam. It is not Broadcom material and does not reproduce exam questions."],
};
(window.COURSES = window.COURSES || []).push(window.COURSE);
