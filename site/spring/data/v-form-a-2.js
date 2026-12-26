// The animations of the questions of q-form-a-2.js. The format is in site/engine/anim.js. The name of each one starts with fa and the place of its
// question in the form: fa13- for the first one of the file, and so on up to fa23-.
// An exam shows them whole, in its correction. They have a tip all the same, because every animation has the same shape.
(() => {
  const { B, chain, opts, Q } = window.AK, D = window.ANIM;

  D["fa13-getting-ready"] = [2,
    ["El contenedor crea el objeto y le inyecta lo que necesita. Recién entonces lo deja prepararse.", "The container creates the object and injects what it needs. Only then does it let the object get ready.", chain([["crear", "create", "ok"], ["inyectar", "inject", "ok"], ["prepararse", "get ready", "hot"], ["listo", "ready"]], { y: 30 })],
    ["Hay tres maneras de decir cómo se prepara: una anotación en el método, una interfaz en la clase, un nombre en @Bean. Si un bean usa las tres, ¿cuál va primero?", "There are three ways to say how it gets ready: an annotation on the method, an interface on the class, a name in @Bean. If a bean uses all three, which one goes first?", { ...opts([["nombre en @Bean", "name in @Bean"], ["interfaz", "interface"], ["anotación", "annotation"]], -1, 125), ...Q("?", "hot", 205) }],
    ["De lo más cercano al método a lo más lejano: la anotación, después la interfaz, y al final el nombre que escribió la configuración.", "From what is closest to the method to what is furthest: the annotation, then the interface, and last the name that the configuration wrote.", { ...opts([["1. anotación", "1. annotation", "ok", "@PostConstruct"], ["2. interfaz", "2. interface", "ok", "afterPropertiesSet()"], ["3. nombre en @Bean", "3. name in @Bean", "ok", "initMethod"]], -1, 125), q: null }],
    ["Al cerrar, el orden es el mismo: @PreDestroy, destroy() de DisposableBean y el destroyMethod.", "On closing, the order is the same: @PreDestroy, destroy() of DisposableBean and the destroyMethod.", { ...opts([["1. anotación", "1. annotation", "gold", "@PreDestroy"], ["2. interfaz", "2. interface", "gold", "destroy()"], ["3. nombre en @Bean", "3. name in @Bean", "gold", "destroyMethod"]], -1, 125) }],
  ];
})();
