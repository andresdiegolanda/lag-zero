// The questions of Testing: the part "testing" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-testing.js.
KQ.push(
{ id: "T1", s: "T", obj: "4.1.2", t: "s",
  q: "FeeServiceTest and BookingServiceTest are both annotated with @SpringJUnitConfig(ClubConfig.class) and nothing else, and they run in the same test suite. How many times is the application context loaded?",
  o: ["Once: the second class reuses the cached context", "Twice: once for each test class", "Once for each test method of the two classes", "Twice, unless both classes extend the same base class"], a: [0],
  e: "El framework de tests guarda cada contexto en una cache, con una clave armada con su configuración: clases, profiles, properties y otros datos. Las dos clases dan la misma clave, así que la segunda recibe el contexto ya levantado.",
  x: "The test framework keeps each context in a cache, under a key made of its configuration: classes, profiles, properties and other data. Both classes give the same key, so the second one receives the context that is already loaded.",
  p: "context-tests/2", v: "t1-same-order", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-ctx-management-caching"] },
{ id: "T2", s: "T", obj: "4.2.4", t: "s",
  q: "A test class is annotated with @WebMvcTest(FeeController.class). FeeController receives a FeeService, which is a @Service, in its constructor. What does the test have to add?",
  o: ["A FeeService bean, for example with @MockBean", "Nothing: the services that a controller uses are scanned with it", "An @Autowired field of type FeeService", "A web server, with webEnvironment = RANDOM_PORT"], a: [0],
  e: "@WebMvcTest es un slice test: levanta la parte web y busca controllers, filtros y otras piezas de esa capa, pero no los @Service ni los @Component comunes. Lo que el controller necesita lo pone el test, casi siempre con @MockBean.",
  x: "@WebMvcTest is a slice test: it starts the web part and scans controllers, filters and other pieces of that layer, but not the @Service classes or the regular @Component ones. What the controller needs is supplied by the test, usually with @MockBean.",
  p: "test-slices/2", v: "t2-rehearsal", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.spring-mvc-tests"] },
);
