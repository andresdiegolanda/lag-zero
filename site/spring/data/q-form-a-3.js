// Form A, part 3 of 4: Data Management and Spring MVC. Its questions have the places 24 to 39 of the 60, in the order of this file.
// A question of a form is in no other file, and training never shows it. What this part owes is in "forms", in course.js.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-form-a-3.js.
FORMS.A.push(
{ s: "D", obj: "2.2.2", t: "s",
  q: "pay() is @Transactional and inserts a payment. Then it calls record() on another bean, which is @Transactional(propagation = Propagation.REQUIRES_NEW), inserts an audit row and returns. After that, pay() throws a RuntimeException. Which rows are in the database?",
  o: ["Only the audit row", "Neither of the two", "Both of them", "Only the payment"], a: [0],
  e: "REQUIRES_NEW suspende la transacción de afuera y abre una propia, que hizo commit cuando record() terminó. El rollback de pay() deshace solo lo suyo: el pago.",
  x: "REQUIRES_NEW suspends the outer transaction and opens one of its own, which committed when record() returned. The rollback of pay() undoes only what is its own: the payment.",
  p: "propagation/2", v: "fa24-two-tabs", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#tx-propagation-requires_new", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Propagation.html"] },
);
