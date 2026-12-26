// Form A, part 2 of 4: Spring Core, second half. Its questions have the places 13 to 23 of the 60, in the order of this file.
// A question of a form is in no other file, and training never shows it. What this part owes is in "forms", in course.js.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-form-a-2.js.
FORMS.A.push(
{ s: "K", obj: "1.5.1", t: "s",
  q: "A bean class has a method open() with @PostConstruct, implements InitializingBean, and is declared with @Bean(initMethod = \"start\"). In which order does the container call the three methods?",
  o: ["open(), afterPropertiesSet(), start()", "start(), open(), afterPropertiesSet()", "afterPropertiesSet(), open(), start()", "open(), start(), afterPropertiesSet()"], a: [0],
  e: "Cuando un bean junta varios callbacks de inicio con nombres distintos, van en este orden: primero los métodos con @PostConstruct, después afterPropertiesSet() de InitializingBean, y al final el initMethod propio.",
  x: "When a bean combines several initialization callbacks with different names, they go in this order: first the methods with @PostConstruct, then afterPropertiesSet() of InitializingBean, and last the custom initMethod.",
  p: "bean-lifecycle/2", v: "fa13-getting-ready", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-lifecycle-combined-effects"] },
);
