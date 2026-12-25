// The Spring course: its names, its exam, its counts, its parts and its storage keys. This is the one place that holds them.
// The main page reads this file too. The shape is in docs/site-contract.md. The exam facts come from the two sources in data/guide.js.
window.COURSE = {
  id: "spring",
  // In preparation: the main page says so, and the course has only the parts listed below.
  open: false,
  name: "Spring",
  title: "Lag Zero Spring",
  tagline: ["en preparación para el examen 2V0-72.22", "in preparation for exam 2V0-72.22"],
  about: ["Las seis secciones del examen, objetivo por objetivo. Las preguntas llegan sección por sección.",
    "The six sections of the exam, objective by objective. The questions arrive section by section."],
  exam: { name: "Spring Professional Develop", code: "2V0-72.22", topic: "spring", minutes: 130, questions: 60, score: 300 },
  // The exam guide gives no weight for a section, so there is no w here.
  sections: [
    { id: "K", n: "Spring Core", en: "Spring Core" },
    { id: "D", n: "Gestión de datos", en: "Data Management" },
    { id: "M", n: "Spring MVC", en: "Spring MVC" },
    { id: "T", n: "Pruebas", en: "Testing" },
    { id: "S", n: "Seguridad", en: "Security" },
    { id: "B", n: "Spring Boot", en: "Spring Boot" },
  ],
  parts: ["guia"],
  counts: { objectives: 57 },
  keys: { state: "lagzero.spring.v1", time: "lagzero.spring.time.v1" },
  // The course that teaches the subject. It is not published yet, so no page links to it.
  prumathe: { url: "https://prumathe.andresdiegolanda.workers.dev/spring-from-scratch/", open: false, name: ["Spring desde cero", "Spring from scratch"] },
  foot: ["Material propio de estudio. No es material de Broadcom ni reproduce preguntas del examen.", "Own study material. It is not Broadcom material and does not reproduce exam questions."],
};
(window.COURSES = window.COURSES || []).push(window.COURSE);
