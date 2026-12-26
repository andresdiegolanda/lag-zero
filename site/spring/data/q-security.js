// The questions of Security: the part "security" of the bank in course.js. Own questions, written from the official documentation.
// Every fact is [PROVEN: the pages that each question names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-security.js.
KQ.push(
{ id: "S1", s: "S", obj: "5.2", t: "s",
  q: "http.authorizeRequests().antMatchers(\"/fees/**\").hasRole(\"MEMBER\").antMatchers(\"/fees/report\").hasRole(\"TREASURER\"). Ana is logged in and only has the role MEMBER. What does she get from GET /fees/report?",
  o: ["The report: the first rule already matches", "403 Forbidden: the most specific rule wins", "403 Forbidden: she has to meet both rules", "A redirect to the login page"], a: [0],
  e: "Las reglas se miran en el orden en que se declararon, y se usa la primera que coincide. /fees/report coincide con /fees/**, que solo pide MEMBER, así que la regla de TREASURER nunca se mira. Las más específicas van primero.",
  x: "The rules are considered in the order they were declared, and the first match is used. /fees/report matches /fees/**, which only asks for MEMBER, so the rule for TREASURER is never looked at. The most specific ones go first.",
  p: "authorize-requests/3", v: "s1-guard-list", src: ["https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#servlet-authorization-filtersecurityinterceptor", "https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#ns-minimal"] },
// [INFERRED: what happens without @EnableGlobalMethodSecurity, from the default of prePostEnabled, which is false, and from the scene that p names]
{ id: "S2", s: "S", obj: "5.3", t: "s",
  q: "A service method is annotated with @PreAuthorize(\"hasRole('ADMIN')\"). The application uses Spring Security 5.5, and no class carries @EnableGlobalMethodSecurity. Bruno, who only has the role MEMBER, reaches a call to that method. What happens?",
  o: ["The method runs: nothing reads the annotation", "AccessDeniedException is thrown before the method runs", "The method runs, and its result is discarded", "The application does not start, because the annotation has no support"], a: [0],
  e: "La anotación sola no protege nada. En esta versión, @PreAuthorize se activa con @EnableGlobalMethodSecurity(prePostEnabled = true), que por defecto vale false. Sin eso no hay un proxy que mire la regla.",
  x: "The annotation alone protects nothing. In this version, @PreAuthorize is turned on with @EnableGlobalMethodSecurity(prePostEnabled = true), which is false by default. Without it there is no proxy that looks at the rule.",
  p: "method-security/3", v: "s2-sign", src: ["https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#enableglobalmethodsecurity", "https://docs.spring.io/spring-security/site/docs/5.5.x/api/org/springframework/security/config/annotation/method/configuration/EnableGlobalMethodSecurity.html"] },
);
