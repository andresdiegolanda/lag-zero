// The flashcards of the Spring course: what has to be known by heart. The shape is that of CARD, in meta.js.
// Every fact is [PROVEN: the pages that each flashcard names in src, 2026-12-26], unless a comment above it says otherwise.
// How to write one is in docs/how-to-write-spring-content.md. The animations are in v-cards.js.
CARD({ key: ["scope de un bean, por defecto", "scope of a bean, by default"], value: ["singleton", "singleton"], s: "K",
  note: ["Una instancia por contenedor y por bean definition, para todos los que lo piden.", "One instance per container and per bean definition, for everybody who asks for it."],
  p: "scopes/1", v: "c-scope", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-singleton"] });
CARD({ key: ["@Bean: nombre del bean, por defecto", "@Bean: name of the bean, by default"], value: ["el nombre del método", "the name of the method"], s: "K",
  note: ["Con el atributo name le ponés otro, y entonces el nombre del método no cuenta.", "With the attribute name you give it another one, and then the name of the method does not count."],
  p: "bean-methods/1", v: "c-bean-name", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/context/annotation/Bean.html"] });
CARD({ key: ["@ComponentScan sin paquete: de dónde parte", "@ComponentScan with no package: where it starts"], value: ["del paquete de la clase que lleva la anotación", "from the package of the class that has the annotation"], s: "K",
  note: ["Con basePackages le decís otro, y con basePackageClasses, el de una clase.", "With basePackages you give it another one, and with basePackageClasses, the one of a class."],
  p: "component-scanning/2", v: "c-scan-start", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/context/annotation/ComponentScan.html"] });
CARD({ key: ["@Autowired: valor de required, por defecto", "@Autowired: value of required, by default"], value: ["true", "true"], s: "K",
  note: ["Con false, si falta el bean, el setter no se llama y el campo queda como estaba.", "With false, if the bean is missing, the setter is not called and the field stays as it was."],
  p: "autowired/2", v: "c-required", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/beans/factory/annotation/Autowired.html", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-autowired-annotation"] });
CARD({ key: ["getBean por tipo, con dos candidatos", "getBean by type, with two candidates"], value: ["NoUniqueBeanDefinitionException", "NoUniqueBeanDefinitionException"], s: "K",
  note: ["Si no hay ninguno es NoSuchBeanDefinitionException, su clase madre.", "If there is none it is NoSuchBeanDefinitionException, its parent class."],
  p: "get-bean/3", v: "c-no-unique", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/beans/factory/BeanFactory.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/beans/factory/NoUniqueBeanDefinitionException.html"] });
CARD({ key: ["dos beans que se piden por constructor", "two beans that ask for each other in the constructor"], value: ["BeanCurrentlyInCreationException", "BeanCurrentlyInCreationException"], s: "K",
  note: ["Con setters el contexto puede arrancar, aunque la documentación no lo recomienda.", "With setters the context can start, although the documentation does not recommend it."],
  p: "creation-order/3", v: "c-cycle", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-dependency-resolution"] });
CARD({ key: ["scopes que piden una aplicación web", "scopes that need a web application"], value: ["request, session, application, websocket", "request, session, application, websocket"], s: "K",
  note: ["En un contexto común, sin web, usar uno da una IllegalStateException: no conoce ese scope.", "In an ordinary context, with no web, using one gives an IllegalStateException: it does not know that scope."],
  p: "scopes/3", v: "c-web-scopes", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-other"] });
CARD({ key: ["callback que un prototype no recibe", "callback that a prototype does not receive"], value: ["@PreDestroy", "@PreDestroy"], s: "K",
  note: ["Ni ningún otro de destrucción. Limpiar ese objeto le toca a quien lo pidió.", "Nor any other one of destruction. Cleaning up that object is up to whoever asked for it."],
  p: "lifecycle-callbacks/3", v: "c-prototype-end", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes-prototype"] });
CARD({ key: ["orden de los callbacks de inicio", "order of the initialization callbacks"], value: ["@PostConstruct, afterPropertiesSet, initMethod", "@PostConstruct, afterPropertiesSet, initMethod"], s: "K",
  note: ["Al final, el mismo orden: @PreDestroy, destroy() de DisposableBean y destroyMethod.", "At the end, the same order: @PreDestroy, destroy() of DisposableBean and destroyMethod."],
  p: "bean-lifecycle/2", v: "c-init-order", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-lifecycle-combined-effects"] });
CARD({ key: ["@Bean de un BeanFactoryPostProcessor: cómo va el método", "@Bean of a BeanFactoryPostProcessor: how the method goes"], value: ["static", "static"], s: "K",
  note: ["Así el contenedor lo llama sin crear antes de tiempo la clase de configuración.", "That way the container calls it without creating the configuration class too early."],
  p: "post-processors/3", v: "c-static", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/context/annotation/Bean.html", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-java-injecting-imported-beans"] });
CARD({ key: ["profile que vale cuando nadie eligió ninguno", "profile that applies when nobody chose one"], value: ["default", "default"], s: "K",
  note: ["Se apaga apenas activás cualquier otro. Con spring.profiles.default le cambiás el nombre.", "It goes off as soon as you activate any other one. With spring.profiles.default you change its name."],
  p: "profiles/2", v: "c-default-profile", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-definition-profiles-default"] });
CARD({ key: ["@Value: valor por si falta la clave", "@Value: a value in case the key is missing"], value: ["${clave:valor}", "${key:value}"], s: "K",
  note: ["Sin ese valor, y con un PropertySourcesPlaceholderConfigurer, la clave que falta no deja arrancar.", "Without that value, and with a PropertySourcesPlaceholderConfigurer, the missing key stops the startup."],
  p: "external-properties/1", v: "c-value-default", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-value-annotations"] });
CARD({ key: ["@Value: cómo se escribe una expresión SpEL", "@Value: how a SpEL expression is written"], value: ["#{ ... }", "#{ ... }"], s: "K",
  note: ["Con ${ ... } no se calcula nada: se busca una clave.", "With ${ ... } nothing is worked out: a key is looked up."],
  p: "spel/1", v: "c-spel", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#expressions-beandef", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-value-annotations"] });
CARD({ key: ["Spring AOP sin Boot: proxy de un bean con interfaz", "Spring AOP without Boot: proxy of a bean with an interface"], value: ["JDK dynamic proxy", "JDK dynamic proxy"], s: "K",
  note: ["Sin interfaz es de CGLIB. Spring Boot usa CGLIB para todos por defecto: spring.aop.proxy-target-class vale true.", "With no interface it is a CGLIB one. Spring Boot uses CGLIB for all by default: spring.aop.proxy-target-class is true."],
  p: "proxies/2", v: "c-jdk-proxy", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-introduction-proxies", "https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/application-properties.html#appendix.application-properties.core"] });
CARD({ key: ["anotación que pone a trabajar a los @Aspect", "annotation that puts the @Aspect classes to work"], value: ["@EnableAspectJAutoProxy", "@EnableAspectJAutoProxy"], s: "K",
  note: ["Va en una clase con @Configuration. Y el aspect tiene que ser un bean: con @Aspect sola, el scan no lo ve.", "It goes on a class with @Configuration. And the aspect has to be a bean: with @Aspect alone, the scan does not see it."],
  p: "first-aspect/1", v: "c-aspectj", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-enable-aspectj-java", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-at-aspectj"] });
CARD({ key: ["en un pointcut, los parámetros (..)", "in a pointcut, the parameters (..)"], value: ["cualquier cantidad, también ninguno", "any number of them, even none"], s: "K",
  note: ["(*) es uno solo, de cualquier tipo, y () es ninguno.", "(*) is exactly one, of any type, and () is none."],
  p: "pointcuts/2", v: "c-dots", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-pointcuts-examples"] });
CARD({ key: ["advice que contesta sin llamar al método", "advice that answers without calling the method"], value: ["@Around", "@Around"], s: "K",
  note: ["Recibe un ProceedingJoinPoint. El método solo corre si llamás a proceed().", "It receives a ProceedingJoinPoint. The method only runs if you call proceed()."],
  p: "advice-types/3", v: "c-around", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-introduction-defn", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-ataspectj-around-advice"] });
CARD({ key: ["@Transactional: propagation por defecto", "@Transactional: default propagation"], value: ["REQUIRED", "REQUIRED"], s: "D",
  note: ["Se une a la transacción que ya hay, y si no hay ninguna abre una.", "It joins the transaction that is already there, and opens one if there is none."],
  p: "propagation/1", v: "c-propagation", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Transactional.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Propagation.html"] });
CARD({ key: ["propagation que siempre abre una transacción propia", "propagation that always opens a transaction of its own"], value: ["REQUIRES_NEW", "REQUIRES_NEW"], s: "D",
  note: ["Si había una abierta, la suspende. MANDATORY es la que falla cuando no hay ninguna.", "If there was one open, it suspends it. MANDATORY is the one that fails when there is none."],
  p: "propagation/2", v: "c-requires-new", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Propagation.html", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#tx-propagation-requires_new"] });
CARD({ key: ["@Transactional: qué hace rollback, por defecto", "@Transactional: what causes a rollback, by default"], value: ["RuntimeException y Error", "RuntimeException and Error"], s: "D",
  note: ["Las excepciones chequeadas no. Las sumás con rollbackFor.", "Checked exceptions do not. You add them with rollbackFor."],
  p: "rollback/1", v: "c-rollback", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/transaction/annotation/Transactional.html"] });
CARD({ key: ["@Transactional en un test: cómo termina", "@Transactional on a test: how it ends"], value: ["con un rollback", "with a rollback"], s: "D",
  note: ["Con @Commit, lo que escribió el test queda.", "With @Commit, what the test wrote stays."],
  p: "test-transactions/2", v: "c-test-rollback", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-tx-rollback-and-commit-behavior", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#spring-testing-annotation-commit"] });
CARD({ key: ["queryForObject, si no hay ninguna fila", "queryForObject, if there is no row"], value: ["EmptyResultDataAccessException", "EmptyResultDataAccessException"], s: "D",
  note: ["Con dos filas o más es IncorrectResultSizeDataAccessException, su clase madre.", "With two rows or more it is IncorrectResultSizeDataAccessException, its parent class."],
  p: "jdbc-template/3", v: "c-empty-result", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/jdbc/core/JdbcTemplate.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/dao/EmptyResultDataAccessException.html"] });
CARD({ key: ["callback de JDBC: cada fila, un objeto", "JDBC callback: each row, one object"], value: ["RowMapper", "RowMapper"], s: "D",
  note: ["ResultSetExtractor recibe el resultado entero, y RowCallbackHandler no devuelve nada.", "ResultSetExtractor receives the whole result, and RowCallbackHandler returns nothing."],
  p: "jdbc-callbacks/1", v: "c-row-mapper", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/jdbc/core/RowMapper.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/jdbc/core/ResultSetExtractor.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/jdbc/core/RowCallbackHandler.html"] });
CARD({ key: ["ddl-auto por defecto, con una base embebida", "ddl-auto by default, with an embedded database"], value: ["create-drop", "create-drop"], s: "D",
  note: ["Es spring.jpa.hibernate.ddl-auto, de Boot. Con otra base, o con Flyway o Liquibase, es none.", "It is spring.jpa.hibernate.ddl-auto, of Boot. With another database, or with Flyway or Liquibase, it is none."],
  p: "jpa-with-boot/1", v: "c-ddl-auto", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.data-access.jpa-properties"] });
CARD({ key: ["findById de un repositorio: qué devuelve", "findById of a repository: what it returns"], value: ["un Optional", "an Optional"], s: "D",
  note: ["Si no hay nada con ese id, llega vacío. El método es de CrudRepository.", "If there is nothing with that id, it comes empty. The method belongs to CrudRepository."],
  p: "data-repositories/1", v: "c-find-by-id", src: ["https://docs.spring.io/spring-data/commons/docs/2.5.x/api/org/springframework/data/repository/CrudRepository.html", "https://docs.spring.io/spring-data/jpa/docs/2.5.x/reference/html/#repositories.core-concepts"] });
CARD({ key: ["server.port, por defecto", "server.port, by default"], value: ["8080", "8080"], s: "M",
  note: ["Con 0, Boot busca un puerto libre.", "With 0, Boot looks for a free port."],
  p: "web-application/3", v: "c-port", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.webserver.change-port", "https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.webserver.use-random-port"] });
CARD({ key: ["@RestController, en dos anotaciones", "@RestController, as two annotations"], value: ["@Controller y @ResponseBody", "@Controller and @ResponseBody"], s: "M",
  note: ["Lo que devuelve cada método va al body, y no se usa para buscar una página.", "What each method returns goes to the body, and is not used to look for a page."],
  p: "get-controller/3", v: "c-rest-controller", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/web.html#mvc-ann-controller"] });
CARD({ key: ["status: la dirección existe, el verbo no", "status: the address exists, the verb does not"], value: ["405 Method Not Allowed", "405 Method Not Allowed"], s: "M",
  note: ["Viene con el header Allow, que dice qué verbos hay.", "It comes with the Allow header, which says which verbs there are."],
  p: "request-path/3", v: "c-405", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/web/servlet/mvc/support/DefaultHandlerExceptionResolver.html"] });
CARD({ key: ["RestTemplate: excepción de un 4xx", "RestTemplate: exception of a 4xx"], value: ["HttpClientErrorException", "HttpClientErrorException"], s: "M",
  note: ["La de un 5xx es HttpServerErrorException.", "The one of a 5xx is HttpServerErrorException."],
  p: "rest-template/3", v: "c-4xx", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/web/client/DefaultResponseErrorHandler.html", "https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/web/client/HttpClientErrorException.html"] });
CARD({ key: ["war en un servidor propio: qué clase extendés", "war in a server of your own: which class you extend"], value: ["SpringBootServletInitializer", "SpringBootServletInitializer"], s: "M",
  note: ["Redefinís su método configure, que dice con qué clase arranca la aplicación.", "You override its configure method, which says with which class the application starts."],
  p: "package-and-deploy/3", v: "c-war", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.traditional-deployment.war", "https://docs.spring.io/spring-boot/docs/2.5.x/api/org/springframework/boot/web/servlet/support/SpringBootServletInitializer.html"] });
CARD({ key: ["JUnit 5: objetos de la clase de test, por defecto", "JUnit 5: objects of the test class, by default"], value: ["uno nuevo para cada test", "a new one for each test"], s: "T",
  note: ["Con @TestInstance(Lifecycle.PER_CLASS) hay uno solo para todos.", "With @TestInstance(Lifecycle.PER_CLASS) there is only one for all of them."],
  p: "junit-5/2", v: "c-per-method", src: ["https://junit.org/junit5/docs/5.7.2/user-guide/#writing-tests-test-instance-lifecycle"] });
CARD({ key: ["@SpringJUnitConfig, en dos anotaciones", "@SpringJUnitConfig, as two annotations"], value: ["@ExtendWith y @ContextConfiguration", "@ExtendWith and @ContextConfiguration"], s: "T",
  note: ["La extensión que pone es SpringExtension, que une JUnit con Spring.", "The extension it sets is SpringExtension, which joins JUnit with Spring."],
  p: "context-tests/1", v: "c-junit-config", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#integration-testing-annotations-junit-jupiter-springjunitconfig"] });
CARD({ key: ["anotación que elige los profiles de un test", "annotation that chooses the profiles of a test"], value: ["@ActiveProfiles", "@ActiveProfiles"], s: "T",
  note: ["Va en la clase del test. @Profile es la otra punta: marca los beans.", "It goes on the class of the test. @Profile is the other end: it marks the beans."],
  p: "test-profiles/1", v: "c-active-profiles", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#spring-testing-annotation-activeprofiles", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-definition-profiles-java"] });
CARD({ key: ["@Sql: cuándo corre, por defecto", "@Sql: when it runs, by default"], value: ["antes de cada test", "before each test"], s: "T",
  note: ["Es BEFORE_TEST_METHOD, el valor de executionPhase. El otro es AFTER_TEST_METHOD.", "It is BEFORE_TEST_METHOD, the value of executionPhase. The other one is AFTER_TEST_METHOD."],
  p: "database-tests/3", v: "c-sql", src: ["https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/org/springframework/test/context/jdbc/Sql.html", "https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-executing-sql-declaratively-script-execution-phases"] });
CARD({ key: ["@SpringBootTest: webEnvironment, por defecto", "@SpringBootTest: webEnvironment, by default"], value: ["MOCK", "MOCK"], s: "T",
  note: ["Hay contexto web, pero no arranca ningún servidor. Con RANDOM_PORT, sí.", "There is a web context, but no server starts. With RANDOM_PORT, it does."],
  p: "boot-integration-tests/1", v: "c-web-environment", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications"] });
CARD({ key: ["@SpringBootTest: anotación que agrega MockMvc", "@SpringBootTest: annotation that adds MockMvc"], value: ["@AutoConfigureMockMvc", "@AutoConfigureMockMvc"], s: "T",
  note: ["@WebMvcTest ya la trae puesta.", "@WebMvcTest already has it."],
  p: "mock-mvc/1", v: "c-mock-mvc", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.with-mock-environment", "https://docs.spring.io/spring-boot/docs/2.5.x/api/org/springframework/boot/test/autoconfigure/web/servlet/WebMvcTest.html"] });
CARD({ key: ["@WebMvcTest: cuáles de tus clases carga", "@WebMvcTest: which of your classes it loads"], value: ["las de la web, como @Controller", "the web ones, such as @Controller"], s: "T",
  note: ["También @ControllerAdvice, Filter y WebMvcConfigurer. Un @Service queda afuera.", "Also @ControllerAdvice, Filter and WebMvcConfigurer. A @Service stays out."],
  p: "test-slices/2", v: "c-web-mvc-test", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.spring-mvc-tests", "https://docs.spring.io/spring-boot/docs/2.5.x/api/org/springframework/boot/test/autoconfigure/web/servlet/WebMvcTest.html"] });
CARD({ key: ["@DataJpaTest: qué base usa, por defecto", "@DataJpaTest: which database it uses, by default"], value: ["una embebida, en memoria", "an embedded one, in memory"], s: "T",
  note: ["Carga las entidades y los repositorios, y cada test termina con un rollback.", "It loads the entities and the repositories, and each test ends with a rollback."],
  p: "test-slices/3", v: "c-data-jpa-test", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/api/org/springframework/boot/test/autoconfigure/orm/jpa/DataJpaTest.html", "https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.autoconfigured-spring-data-jpa"] });
CARD({ key: ["hasRole(\"ADMIN\"): qué authority busca", "hasRole(\"ADMIN\"): which authority it looks for"], value: ["ROLE_ADMIN", "ROLE_ADMIN"], s: "S",
  note: ["hasAuthority no agrega nada: ahí el nombre se escribe entero.", "hasAuthority adds nothing: there you write the whole name."],
  p: "authorize-requests/2", v: "c-has-role", src: ["https://docs.spring.io/spring-security/site/docs/5.5.x/api/org/springframework/security/config/annotation/web/configurers/ExpressionUrlAuthorizationConfigurer.AuthorizedUrl.html"] });
CARD({ key: ["DelegatingPasswordEncoder: prefijo al guardar, por defecto", "DelegatingPasswordEncoder: prefix when it stores, by default"], value: ["{bcrypt}", "{bcrypt}"], s: "S",
  note: ["El prefijo dice con qué encoder se compara. {noop} es una contraseña en texto plano.", "The prefix says which encoder does the comparison. {noop} is a password in plain text."],
  p: "authentication/2", v: "c-bcrypt", src: ["https://docs.spring.io/spring-security/site/docs/5.5.x/api/org/springframework/security/crypto/factory/PasswordEncoderFactories.html", "https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#authentication-password-storage-dpe-format"] });
CARD({ key: ["@EnableGlobalMethodSecurity: atributo que activa @PreAuthorize", "@EnableGlobalMethodSecurity: attribute that enables @PreAuthorize"], value: ["prePostEnabled = true", "prePostEnabled = true"], s: "S",
  note: ["Por defecto es false. Para @Secured es securedEnabled, y para @RolesAllowed, jsr250Enabled.", "By default it is false. For @Secured it is securedEnabled, and for @RolesAllowed, jsr250Enabled."],
  p: "method-security/3", v: "c-pre-post", src: ["https://docs.spring.io/spring-security/site/docs/5.5.x/api/org/springframework/security/config/annotation/method/configuration/EnableGlobalMethodSecurity.html"] });
CARD({ key: ["@SpringBootApplication: configuración, @ComponentScan y...", "@SpringBootApplication: configuration, @ComponentScan and..."], value: ["@EnableAutoConfiguration", "@EnableAutoConfiguration"], s: "B",
  note: ["Son tres anotaciones en una. La de configuración es @SpringBootConfiguration.", "It is three annotations in one. The configuration one is @SpringBootConfiguration."],
  p: "why-boot/3", v: "c-three-in-one", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.using-the-springbootapplication-annotation"] });
CARD({ key: ["BOM con las versiones que maneja Boot", "BOM with the versions that Boot manages"], value: ["spring-boot-dependencies", "spring-boot-dependencies"], s: "B",
  note: ["Por eso un starter se escribe sin versión. Si ponés una, gana la tuya.", "That is why a starter is written with no version. If you give one, yours wins."],
  p: "dependency-management/2", v: "c-bom", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.build-systems.dependency-management"] });
CARD({ key: ["properties en Boot: qué gana, fuera de los tests y de devtools", "properties in Boot: what wins, outside tests and devtools"], value: ["los argumentos, como --server.port=9000", "the arguments, such as --server.port=9000"], s: "B",
  note: ["De los lugares más usados, después vienen -D, las variables de entorno y los archivos.", "Of the most used places, next come -D, the environment variables and the files."],
  p: "boot-properties/2", v: "c-arguments", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.external-config"] });
CARD({ key: ["Boot 2.5: archivo con la lista de auto-configurations", "Boot 2.5: file with the list of auto-configurations"], value: ["META-INF/spring.factories", "META-INF/spring.factories"], s: "B",
  note: ["Van bajo la clave EnableAutoConfiguration, con su paquete. El scan no debe encontrarlas.", "They go under the key EnableAutoConfiguration, with its package. The scan must not find them."],
  p: "auto-configuration/1", v: "c-factories", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.developing-auto-configuration.locating-auto-configuration-candidates"] });
CARD({ key: ["condición con la que Boot se retira si ya hay un bean tuyo", "condition with which Boot backs away if there is a bean of yours"], value: ["@ConditionalOnMissingBean", "@ConditionalOnMissingBean"], s: "B",
  note: ["Sirve porque las auto-configurations se cargan después de tus beans.", "It works because the auto-configurations are loaded after your beans."],
  p: "override-boot/2", v: "c-missing-bean", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.developing-auto-configuration.condition-annotations.bean-conditions"] });
CARD({ key: ["Actuator 2.5: endpoints por HTTP, por defecto", "Actuator 2.5: endpoints over HTTP, by default"], value: ["solo health", "only health"], s: "B",
  note: ["Los demás se abren con management.endpoints.web.exposure.include.", "The others are opened with management.endpoints.web.exposure.include."],
  p: "actuator/2", v: "c-exposed", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.exposing"] });
CARD({ key: ["matcher que cubre todos los endpoints de Actuator", "matcher that covers every Actuator endpoint"], value: ["EndpointRequest.toAnyEndpoint()", "EndpointRequest.toAnyEndpoint()"], s: "B",
  note: ["Para nombrar solo algunos se usa to, como en to(HealthEndpoint.class).", "To name only some of them you use to, as in to(HealthEndpoint.class)."],
  p: "secure-actuator/2", v: "c-any-endpoint", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.security", "https://docs.spring.io/spring-boot/docs/2.5.x/api/org/springframework/boot/actuate/autoconfigure/security/servlet/EndpointRequest.html"] });
// c-gauge [PROVEN: the source of Gauge and of Counter in Micrometer 1.7.12, the version of Boot 2.5.15, 2026-12-26]. The pages in src are of the current version.
CARD({ key: ["Micrometer: métrica que sube y baja", "Micrometer: metric that goes up and down"], value: ["Gauge", "Gauge"], s: "B",
  note: ["Un Counter solo suma, y un Timer mide cuánto tarda algo.", "A Counter only adds, and a Timer measures how long something takes."],
  p: "custom-metrics/3", v: "c-gauge", src: ["https://docs.micrometer.io/micrometer/reference/concepts/gauges.html", "https://docs.micrometer.io/micrometer/reference/concepts/counters.html", "https://docs.micrometer.io/micrometer/reference/concepts/timers.html"] });
CARD({ key: ["health en DOWN: status de la respuesta", "health in DOWN: status of the response"], value: ["503", "503"], s: "B",
  note: ["También con OUT_OF_SERVICE. Con UP y con UNKNOWN es 200.", "Also with OUT_OF_SERVICE. With UP and with UNKNOWN it is 200."],
  p: "health-indicators/2", v: "c-503", src: ["https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.health.writing-custom-health-indicators"] });
