// The animations of the questions of q-mvc.js. The format is in site/engine/anim.js. The name of each one starts with its question.
// A tip uses other data than the question, names no option as the right one, and stops before the consequence.
(() => {
  const { B, A, X, Q } = window.AK, D = window.ANIM;

  D["m1-missing-piece"] = [2,
    ["Llega /bookings?court=2. Antes de llamar al método, Spring MVC junta lo que pide: saca el 2 de la dirección, lo convierte en int y lo pone en court.", "/bookings?court=2 arrives. Before calling the method, Spring MVC gathers what it asks for: it takes the 2 out of the address, turns it into an int and puts it in court.", { u: B(20, 80, 190, 50, "/bookings?court=2"), x1: A(215, 105, 265, 105), s: B(270, 80, 130, 50, "Spring MVC", "gold", "court = 2"), x2: A(405, 105, 455, 105), m: B(460, 80, 160, 50, "bookings(court)", "ok") }],
    ["Ahora llega /bookings, sin nada más. El método pide court, y nadie dijo que se pudiera omitir. ¿Qué hace Spring MVC con el pedido?", "Now /bookings arrives, with nothing else. The method asks for court, and nobody said that it could be left out. What does Spring MVC do with the request?", { u: B(20, 80, 190, 50, "/bookings", "hot"), s: B(270, 80, 130, 50, "Spring MVC", "hot", "court = ?"), x2: null, m: B(460, 80, 160, 50, "bookings(court)", "dim") }],
    ["Lo corta ahí. El que se equivocó es quien llamó, y eso en HTTP es un 400: el método no llega a correr.", "It stops it there. The mistake is the caller's, and in HTTP that is a 400: the method never gets to run.", { s: B(270, 80, 130, 50, "Spring MVC", "bad", "400"), x1: A(265, 105, 215, 105, "bad"), ...Q("400 Bad Request", "bad") }],
    ["Para que se pueda omitir hay que decirlo: con required = false, con un defaultValue o con un Optional.", "For it to be left out you have to say so: with required = false, with a defaultValue or with an Optional.", { x1: A(215, 105, 265, 105), s: B(270, 80, 130, 50, "Spring MVC", "ok", "court = 1"), x2: A(405, 105, 455, 105, "ok"), m: B(460, 80, 160, 50, "bookings(court)", "ok"), ...Q("@RequestParam(defaultValue = \"1\")", "ok") }],
  ];
  D["m2-deposit-slip"] = [2,
    ["Bruno deja su bolso en el guardarropa del club. El encargado se lo lleva adentro y vuelve con un papel.", "Bruno leaves his bag at the cloakroom of the club. The attendant takes it inside and comes back with a slip.", { b: B(30, 80, 110, 50, "Bruno"), x: A(145, 95, 255, 95), y: A(255, 118, 145, 118), g: B(260, 80, 150, 50, ["guardarropa", "cloakroom"], "gold"), s: B(440, 60, 180, 90, ["papel", "slip"], "hot", "?") }],
    ["Bruno ya sabe qué hay en el bolso, así que no hace falta que se lo describan. ¿Qué le tiene que decir el papel para que le sirva?", "Bruno already knows what is in the bag, so nobody has to describe it to him. What does the slip have to tell him to be useful?", { q: X(530, 185, ["¿qué dice?", "what does it say?"], "big hot") }],
    ["Que el bolso quedó guardado, y en qué estante. Con eso puede volver a buscarlo.", "That the bag is stored, and on which shelf. With that he can come back for it.", { s: B(440, 60, 180, 90, ["guardado", "stored"], "ok", ["estante 12", "shelf 12"]), q: null }],
    ["ResponseEntity.created(location) es ese papel: 201 dice que se creó, y Location dice dónde está. El objeto no hace falta mandarlo de vuelta.", "ResponseEntity.created(location) is that slip: 201 says that it was created, and Location says where it is. There is no need to send the object back.", { s: B(440, 60, 180, 90, "201 Created", "ok", "Location: /bags/12") }],
  ];
})();
