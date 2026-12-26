// The questions of Spring Core, objectives 1.1 to 1.3: the part "core-a" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-core-a.js.
KQ.push(
{ id: "K1", s: "K", obj: "1.2.1", t: "s",
  q: "A @Configuration class has three @Bean methods: feeRepository(), feeService() and bookingService(). The bodies of the last two call feeRepository(). Every bean has the default scope. How many FeeRepository objects does the container end up with?",
  o: ["One, which feeService and bookingService share", "Two, one for each call in the code", "Three, one for the bean and one for each call", "None, until some code asks for feeRepository"], a: [0],
  e: "Spring crea una subclase de la clase @Configuration con CGLIB. Cuando un método @Bean llama a otro, la subclase mira primero si el contenedor ya tiene ese bean, y lo devuelve. El scope por defecto es singleton, así que hay un solo objeto.",
  x: "Spring subclasses the @Configuration class with CGLIB. When one @Bean method calls another, the subclass first looks whether the container already has that bean, and returns it. The default scope is singleton, so there is one object.",
  p: "bean-methods/3", v: "k1-key-board", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-java-further-information-java-config"] },
{ id: "K2", s: "K", obj: "1.2.5", t: "m",
  q: "Which TWO statements about a bean with prototype scope are true?",
  o: ["The container creates a new instance each time the bean is requested", "The container runs its initialization callbacks, but not its destruction callbacks", "A singleton that gets one injected receives a new instance on every method call", "The container keeps every instance and destroys them all when it closes"], a: [0, 1],
  e: "El contenedor crea, configura y entrega una instancia nueva en cada pedido, y no guarda registro de ella: por eso no llama a los callbacks de destrucción. En un singleton se inyecta una sola vez, al crearlo.",
  x: "The container creates, configures and hands over a new instance on each request, and keeps no record of it: that is why it does not call the destruction callbacks. In a singleton it is injected only once, when the singleton is created.",
  p: "lifecycle-callbacks/3", v: "k2-glass", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-prototype", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-sing-prot-interaction"] },
);
