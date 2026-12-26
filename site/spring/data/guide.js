// The field guide of the Spring course. Every fact comes from the two official sources below, read on the date in "read".
// The objectives keep the numbers of the exam guide and are described in our own words.
// A text is [spanish, english]. A technical term of the exam stays in English in the Spanish text.
window.GUIDE = {
  read: "2026-12-25",
  intro: ["Qué entra en el examen Spring Professional Develop, sección por sección, según lo que publica Broadcom.",
    "What goes into the Spring Professional Develop exam, section by section, from what Broadcom publishes."],
  coming: ["El banco de preguntas, los dos exámenes de práctica y las fichas ya están escritos y revisados, y se pueden usar. Falta confirmar dos elecciones de este sitio: cuántas preguntas de cada sección lleva un examen y con qué porcentaje se da por aprobado. Cada respuesta lleva a la escena que la explica en Spring desde cero, el curso de conceptos de Prumathe.",
    "The question bank, the two practice exams and the flashcards are written and reviewed, and they can be used. Two choices of this site are still to be confirmed: how many questions of each section an exam has, and what percentage counts as a pass. Every answer leads to the scene that explains it in Spring from scratch, the concept course of Prumathe."],
  facts: [
    [["Certificación", "Certification"], ["Spring Certified Professional 2024", "Spring Certified Professional 2024"]],
    [["Idioma", "Language"], ["Inglés", "English"]],
    [["Tipo de preguntas", "Kind of questions"], ["Una o varias respuestas correctas", "One or several right answers"]],
    [["Cómo se rinde", "How it is taken"], ["Con supervisión, a través de Pearson VUE", "Proctored, through Pearson VUE"]],
    [["Versiones de referencia", "Reference versions"], ["Spring Framework 5.3, Spring Data 2021.0 y Spring Boot 2.5", "Spring Framework 5.3, Spring Data 2021.0 and Spring Boot 2.5"]],
    [["Experiencia sugerida", "Suggested experience"], ["De 6 a 12 meses como mínimo", "6 to 12 months at least"]],
  ],
  silent: ["La guía no dice cuánto pesa cada sección ni qué porcentaje de respuestas correctas equivale a los 300 puntos.",
    "The guide does not say how much each section weighs, or what percentage of right answers makes the 300 points."],
  sources: [
    [["Guía del examen, actualizada el 26 de enero de 2024 (PDF)", "Exam guide, updated on 26 January 2024 (PDF)"], "https://docs.broadcom.com/doc/vmw-spring-professional-develop-exam-guide"],
    [["Página del examen en Broadcom", "Exam page at Broadcom"], "https://www.broadcom.com/support/education/software/certification/exams/spring-pro-develop-exam"],
  ],
  // For each section: its groups, as [number, title, objectives]. A group with no objectives of its own counts as one.
  sections: {
    K: [
      ["1.1", ["Qué es Spring Framework y qué resuelve", "What Spring Framework is and what it solves"], []],
      ["1.2", ["Configuración en Java", "Configuration in Java"], [
        ["1.2.1", ["Declarar beans desde código Java", "Declare beans from Java code"]],
        ["1.2.2", ["Pedirle un bean al application context", "Get a bean from the application context"]],
        ["1.2.3", ["Repartir la configuración en varios archivos", "Split the configuration into several files"]],
        ["1.2.4", ["Conectar un bean con los que necesita", "Wire a bean to the ones it needs"]],
        ["1.2.5", ["Distinguir los scopes y saber qué cambia cada uno", "Tell the scopes apart and what each one changes"]]]],
      ["1.3", ["Properties y profiles", "Properties and profiles"], [
        ["1.3.1", ["Sacar valores de configuración fuera del código", "Move configuration values out of the code"]],
        ["1.3.2", ["Saber para qué sirve un profile", "Know what a profile is for"]],
        ["1.3.3", ["Escribir expresiones con SpEL", "Write expressions with SpEL"]]]],
      ["1.4", ["Anotaciones y component scanning", "Annotations and component scanning"], [
        ["1.4.1", ["Configurar beans con anotaciones", "Configure beans with annotations"]],
        ["1.4.2", ["Elegir con criterio entre los estilos de configuración", "Choose well between the styles of configuration"]],
        ["1.4.3", ["Correr código al crear y al destruir un bean, con @PostConstruct y @PreDestroy", "Run code when a bean is created and destroyed, with @PostConstruct and @PreDestroy"]],
        ["1.4.4", ["Marcar el papel de una clase con un estereotipo", "Mark the role of a class with a stereotype"]]]],
      ["1.5", ["La vida de un bean", "The life of a bean"], [
        ["1.5.1", ["Seguir un bean de la creación a la destrucción", "Follow a bean from creation to destruction"]],
        ["1.5.2", ["Intervenir con BeanFactoryPostProcessor y con BeanPostProcessor", "Step in with BeanFactoryPostProcessor and with BeanPostProcessor"]],
        ["1.5.3", ["Entender qué agrega un proxy mientras la aplicación corre", "Understand what a proxy adds while the application runs"]],
        ["1.5.4", ["Predecir en qué orden se crean los beans", "Predict the order in which beans are created"]],
        ["1.5.5", ["Resolver los choques al inyectar por tipo", "Solve the clashes of injection by type"]]]],
      ["1.6", ["Programación orientada a aspectos", "Aspect oriented programming"], [
        ["1.6.1", ["Reconocer el problema que AOP viene a resolver", "Recognize the problem AOP is there to solve"]],
        ["1.6.2", ["Escribir un advice y ponerlo a funcionar con Spring AOP", "Write an advice and put it to work with Spring AOP"]],
        ["1.6.3", ["Leer y escribir expresiones de pointcut", "Read and write pointcut expressions"]],
        ["1.6.4", ["Elegir el tipo de advice para cada caso", "Pick the type of advice for each case"]]]],
    ],
    D: [
      ["2.1", ["Spring JDBC", "Spring JDBC"], [
        ["2.1.1", ["Configurar y usar JdbcTemplate", "Set up and use JdbcTemplate"]],
        ["2.1.2", ["Convertir las filas de una consulta con callbacks", "Turn the rows of a query into objects with callbacks"]],
        ["2.1.3", ["Tratar los errores de acceso a datos", "Deal with data access errors"]]]],
      ["2.2", ["Transacciones", "Transactions"], [
        ["2.2.1", ["Poner una operación dentro de una transacción de Spring", "Put an operation inside a Spring transaction"]],
        ["2.2.2", ["Decidir qué pasa cuando una transacción llama a otra: la propagation", "Decide what happens when one transaction calls another: propagation"]],
        ["2.2.3", ["Decir qué errores hacen rollback", "Say which errors cause a rollback"]],
        ["2.2.4", ["Aprovechar las transacciones dentro de una prueba", "Make use of transactions inside a test"]]]],
      ["2.3", ["Spring Boot y Spring Data", "Spring Boot and Spring Data"], [
        ["2.3.1", ["Armar con Spring Boot una aplicación que usa JPA", "Build an application that uses JPA with Spring Boot"]],
        ["2.3.2", ["Definir repositorios de Spring Data para JPA", "Define Spring Data repositories for JPA"]]]],
    ],
    M: [
      ["3.1", ["Aplicaciones web con Spring Boot", "Web applications with Spring Boot"], [
        ["3.1.1", ["Arrancar una aplicación de Spring MVC con Spring Boot", "Start a Spring MVC application with Spring Boot"]],
        ["3.1.2", ["Seguir un pedido REST desde que entra hasta que sale la respuesta", "Follow a REST request from its arrival to its response"]],
        ["3.1.3", ["Responder un GET con un controller simple", "Answer a GET with a simple controller"]],
        ["3.1.4", ["Dejar la aplicación lista para desplegar", "Get the application ready to deploy"]]]],
      ["3.2", ["Aplicaciones REST", "REST applications"], [
        ["3.2.1", ["Escribir endpoints para los distintos verbos de HTTP", "Write endpoints for the different HTTP verbs"]],
        ["3.2.2", ["Llamar a otro servicio con RestTemplate", "Call another service with RestTemplate"]]]],
    ],
    T: [
      ["4.1", ["Probar una aplicación de Spring", "Testing a Spring application"], [
        ["4.1.1", ["Escribir pruebas con JUnit 5", "Write tests with JUnit 5"]],
        ["4.1.2", ["Probar varias piezas juntas con el contexto de Spring", "Test several pieces together with the Spring context"]],
        ["4.1.3", ["Cambiar la configuración de una prueba con un profile", "Change the configuration of a test with a profile"]],
        ["4.1.4", ["Incluir una base de datos en las pruebas", "Bring a database into the tests"]]]],
      ["4.2", ["Pruebas con Spring Boot y MockMvc", "Testing with Spring Boot and MockMvc"], [
        ["4.2.1", ["Activar el soporte de pruebas de Spring Boot", "Turn on the test support of Spring Boot"]],
        ["4.2.2", ["Correr pruebas de integración", "Run integration tests"]],
        ["4.2.3", ["Probar la capa web con MockMvc", "Test the web layer with MockMvc"]],
        ["4.2.4", ["Cargar solo una capa de la aplicación: los slice tests", "Load only one layer of the application: slice tests"]]]],
    ],
    S: [
      ["5.1", ["Los conceptos básicos de seguridad", "The basic concepts of security"], []],
      ["5.2", ["Autenticación y autorización con Spring Security", "Authentication and authorization with Spring Security"], []],
      ["5.3", ["Seguridad a nivel de método", "Security at the level of a method"], []],
    ],
    B: [
      ["6.1", ["Qué trae Spring Boot", "What Spring Boot brings"], [
        ["6.1.1", ["Reconocer y usar sus funciones", "Recognize and use its features"]],
        ["6.1.2", ["Entender cómo maneja las dependencias", "Understand how it manages dependencies"]]]],
      ["6.2", ["Properties y auto-configuration", "Properties and auto-configuration"], [
        ["6.2.1", ["Conocer los lugares de donde se leen las properties", "Know the places properties are read from"]],
        ["6.2.2", ["Apoyarse en la auto-configuration", "Rely on auto-configuration"]],
        ["6.2.3", ["Reemplazar lo que viene configurado", "Replace what comes configured"]]]],
      ["6.3", ["Actuator", "Actuator"], [
        ["6.3.1", ["Configurar sus endpoints", "Configure its endpoints"]],
        ["6.3.2", ["Proteger los endpoints que se ven por HTTP", "Protect the endpoints exposed over HTTP"]],
        ["6.3.3", ["Agregar métricas propias", "Add metrics of your own"]],
        ["6.3.4", ["Agregar health indicators propios", "Add health indicators of your own"]]]],
    ],
  },
};
