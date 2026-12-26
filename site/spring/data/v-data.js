// The animations of the questions of q-data.js. The format is in site/engine/anim.js. The name of each one starts with its question.
// A tip uses other data than the question, names no option as the right one, and stops before the consequence.
(() => {
  const { B, A, X, R, chain, Q, tray } = window.AK, D = window.ANIM;

  D["d1-how-it-ended"] = [3,
    ["Un proxy abre la transacción, deja correr tu método y espera a ver cómo termina.", "A proxy opens the transaction, lets your method run and waits to see how it ends.", chain([["abre", "opens", "gold"], ["tu método", "your method"], ["¿cómo terminó?", "how did it end?", "hot"]], { y: 60 })],
    ["Terminó con una IllegalStateException. Es una RuntimeException, de las que Java no te obliga a declarar: el proxy deshace todo.", "It ended with an IllegalStateException. It is a RuntimeException, one of those that Java does not make you declare: the proxy undoes everything.", { b1: B(240, 60, 160, 54, ["tu método", "your method"], "bad", "IllegalStateException"), b2: B(460, 60, 160, 54, "rollback", "bad") }],
    ["Otro día termina con una IOException, que Java sí te obliga a declarar. ¿El proxy la trata igual?", "Another day it ends with an IOException, which Java does make you declare. Does the proxy treat it the same way?", { b1: B(240, 60, 160, 54, ["tu método", "your method"], "hot", "IOException"), b2: B(460, 60, 160, 54, "?", "hot") }],
    ["No: por defecto la toma como un resultado posible del negocio, y hace commit. La excepción le llega igual a quien llamó.", "No: by default it takes it as a possible outcome of the business, and commits. The exception still reaches the caller.", { b2: B(460, 60, 160, 54, "commit", "ok", ["y la excepción sale", "the exception leaves"]) }],
    ["Si querés que también deshaga, se lo decís en la anotación.", "If you want it to undo in that case too, you say so in the annotation.", { b2: B(460, 60, 160, 54, "rollback", "bad"), ...Q("@Transactional(rollbackFor = IOException.class)", "ok", 170) }],
  ];
  D["d2-one-row"] = [2,
    ["query devuelve una lista. Si la consulta trae dos filas, la lista tiene dos cosas; si no trae ninguna, está vacía. Siempre hay algo para devolver.", "query returns a list. If the query brings two rows, the list has two things; if it brings none, it is empty. There is always something to return.", { m: B(30, 60, 180, 50, "query", "gold"), x: A(215, 85, 285, 85), ...tray("r", 32, ["Ana", "Bruno"], { x: 290, W: 180, w: 70 }), ...tray("s", 92, [], { x: 290, W: 180 }), n: X(380, 120, ["vacía", "empty"]) }],
    ["queryForObject promete otra cosa: el objeto, sin lista. Con una fila es fácil. ¿Y si no hay ninguna?", "queryForObject promises something else: the object, with no list. With one row it is easy. And if there is none?", { m: B(30, 60, 180, 50, "queryForObject", "gold"), n: null, r1: null, r0: R(300, 42, "Ana", "ok", 70), s0: R(300, 102, "?", "hot", 70) }],
    ["No tiene nada que cumpla la promesa, así que lanza EmptyResultDataAccessException.", "It has nothing that keeps the promise, so it throws EmptyResultDataAccessException.", { s0: R(300, 102, ["0 filas", "0 rows"], "bad", 70), ...Q("EmptyResultDataAccessException", "bad", 180) }],
    ["Con dos filas tampoco puede elegir: lanza IncorrectResultSizeDataAccessException, que es la clase de arriba de la otra.", "With two rows it cannot choose either: it throws IncorrectResultSizeDataAccessException, which is the parent class of the other one.", { s0: R(300, 102, ["2 filas", "2 rows"], "bad", 70), ...Q("IncorrectResultSizeDataAccessException", "bad", 180) }],
  ];
})();
