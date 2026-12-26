// The questions of Spring Boot: the part "boot" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-boot.js.
KQ.push(
{ id: "B1", s: "B", obj: "6.2.3", t: "s",
  q: "A Spring Boot application has an embedded database on its classpath, so Boot configures a DataSource for it. You add a @Bean method of your own that returns a DataSource. What is the result?",
  o: ["Only your DataSource is there: the auto-configured one backs away", "Both are there, and the auto-configured one is the primary one", "The application does not start, because there are two candidates", "The auto-configured one replaces yours, because it is created later"], a: [0],
  e: "La auto-configuration no es invasiva: pone un bean solo si vos no definiste el tuyo. Al encontrar tu DataSource, la de Boot se retira, y el resto de la aplicación usa la tuya.",
  x: "Auto-configuration is not invasive: it adds a bean only if you did not define yours. When it finds your DataSource, its own backs away, and the rest of the application uses yours.",
  p: "override-boot/2", v: "b1-own-ball", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.auto-configuration.replacing", "https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.data-access.configure-custom-datasource"] },
{ id: "B2", s: "B", obj: "6.3.1", t: "s",
  q: "A web application on Spring Boot 2.5 adds spring-boot-starter-actuator and sets no property about it. Which endpoints are exposed over HTTP?",
  o: ["Only health", "health and info", "All of them except shutdown", "None, until management.endpoints.web.exposure.include names one"], a: [0],
  e: "Que un endpoint esté habilitado no quiere decir que se vea. Por HTTP, Boot 2.5 expone solo health por defecto; info estaba en esa lista hasta Boot 2.4. Los demás se agregan con management.endpoints.web.exposure.include.",
  x: "An endpoint being enabled does not mean that it can be seen. Over HTTP, Boot 2.5 exposes only health by default; info was in that list up to Boot 2.4. The others are added with management.endpoints.web.exposure.include.",
  p: "actuator/2", v: "b2-windows", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.exposing"] },
);
