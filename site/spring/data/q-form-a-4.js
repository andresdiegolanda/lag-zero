// Form A, part 4 of 4: Testing, Security and Spring Boot. Its questions have the places 40 to 60 of the 60, in the order of this file.
// A question of a form is in no other file, and training never shows it. What this part owes is in "forms", in course.js.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-form-a-4.js.
FORMS.A.push(
{ s: "B", obj: "6.2.1", t: "s",
  q: "The application.properties file inside the jar says server.port=8080. The environment variable SERVER_PORT is 8081. The application is started with java -jar club.jar --server.port=8082. On which port does it listen?",
  o: ["8082", "8081", "8080", "None: it does not start, because the values contradict each other"], a: [0],
  e: "Boot lee las properties de varios lugares en un orden fijo, y el último pisa a los anteriores: el archivo del jar, después las variables de entorno, y más arriba los argumentos de la línea de comandos.",
  x: "Boot reads properties from several places in a fixed order, and the later ones override the earlier ones: the file in the jar, then the environment variables, and above them the command line arguments.",
  p: "boot-properties/2", v: "fa40-closing-time", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.external-config"] },
);
