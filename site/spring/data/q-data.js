// The questions of Data Management: the part "data" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-data.js.
KQ.push(
{ id: "D1", s: "D", obj: "2.2.3", t: "s",
  q: "A @Transactional method, with no other attribute, inserts a payment and then throws ReceiptException, which extends Exception. Nobody catches it inside the method. What happens to the payment?",
  o: ["It stays: the transaction commits, and the caller receives the exception", "It is undone: any exception that leaves the method causes a rollback", "It is undone, and the caller receives an UnexpectedRollbackException", "It stays, and Spring swallows the exception"], a: [0],
  e: "Por defecto solo hacen rollback las excepciones sin chequear, RuntimeException y sus subclases, y los Error. Una excepción chequeada sale del método igual, pero la transacción hace commit. Para cambiarlo se usa rollbackFor.",
  x: "By default only unchecked exceptions, RuntimeException and its subclasses, and Error cause a rollback. A checked exception still leaves the method, but the transaction commits. To change that you use rollbackFor.",
  p: "rollback/2", v: "d1-how-it-ended", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#transaction-declarative-rolling-back", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Transactional.html"] },
{ id: "D2", s: "D", obj: "2.1.1", t: "s",
  q: "jdbcTemplate.queryForObject(\"select name from member where id = ?\", String.class, 99) runs, and no member has that id. What does the call do?",
  o: ["It throws EmptyResultDataAccessException", "It returns null", "It returns an empty String", "It throws the SQLException of the driver"], a: [0],
  e: "queryForObject espera exactamente una fila. Con otra cantidad lanza IncorrectResultSizeDataAccessException, y cuando no hay ninguna, su subclase EmptyResultDataAccessException. Las dos son excepciones sin chequear de Spring.",
  x: "queryForObject expects exactly one row. With any other number it throws IncorrectResultSizeDataAccessException, and when there is none, its subclass EmptyResultDataAccessException. Both are unchecked exceptions of Spring.",
  p: "data-access-exceptions/3", v: "d2-one-row", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/jdbc/core/JdbcTemplate.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/dao/EmptyResultDataAccessException.html"] },
);
