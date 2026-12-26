// The questions of Spring MVC: the part "mvc" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-mvc.js.
KQ.push(
{ id: "M1", s: "M", obj: "3.1.3", t: "s",
  q: "A controller has the method @GetMapping(\"/fees\") List<Fee> fees(@RequestParam int year). A client sends GET /fees, with no parameter. What is the response?",
  o: ["400 Bad Request, and the method does not run", "200 OK, and year is 0", "404 Not Found, because no method matches", "500 Internal Server Error, because null does not fit in an int"], a: [0],
  e: "Un @RequestParam es obligatorio salvo que diga required = false, tenga un defaultValue o sea un Optional. Si falta, Spring MVC lanza MissingServletRequestParameterException y responde 400 sin llamar al método.",
  x: "A @RequestParam is required unless it says required = false, has a defaultValue or is an Optional. When it is missing, Spring MVC throws MissingServletRequestParameterException and answers 400 without calling the method.",
  p: "get-controller/2", v: "m1-missing-piece", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/web.html#mvc-ann-requestparam", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/web/servlet/mvc/support/DefaultHandlerExceptionResolver.html"] },
{ id: "M2", s: "M", obj: "3.2.1", t: "m",
  q: "A POST method that creates a member ends with: return ResponseEntity.created(location).build(). Which TWO things does the response carry?",
  o: ["The status 201", "A Location header with the address of the new member", "The new member, converted to JSON", "The status 200, because the request succeeded"], a: [0, 1],
  e: "created(location) arma una respuesta con el status CREATED, que es 201, y pone la dirección en el header Location. build() la termina sin body, así que el socio nuevo no viaja.",
  x: "created(location) builds a response with the status CREATED, which is 201, and puts the address in the Location header. build() ends it with no body, so the new member does not travel.",
  p: "other-verbs/1", v: "m2-deposit-slip", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/http/ResponseEntity.html"] },
);
