// The flashcards of the Spring course: what has to be known by heart. The shape is that of CARD, in meta.js.
// Every fact is [PROVEN: the pages that each flashcard names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-cards.js.
CARD({ key: ["scope de un bean, por defecto", "scope of a bean, by default"], value: ["singleton", "singleton"], s: "K",
  note: ["Una instancia por contenedor y por bean definition, para todos los que lo piden.", "One instance per container and per bean definition, for everybody who asks for it."],
  p: "scopes/1", v: "c-scope", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-singleton"] });
CARD({ key: ["@Transactional: propagation por defecto", "@Transactional: default propagation"], value: ["REQUIRED", "REQUIRED"], s: "D",
  note: ["Se une a la transacción que ya hay, y si no hay ninguna abre una.", "It joins the transaction that is already there, and opens one if there is none."],
  p: "propagation/1", v: "c-propagation", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Transactional.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Propagation.html"] });
