// The animations of the questions of q-form-a-4.js. The format is in site/engine/anim.js. The name of each one starts with fa and the place of its
// question in the form: fa40- for the first one of the file, and so on up to fa60-.
// An exam shows them whole, in its correction. They have a tip all the same, because every animation has the same shape.
(() => {
  const { B, Q } = window.AK, D = window.ANIM;

  D["fa40-closing-time"] = [2,
    ["En la puerta del club hay tres carteles con la hora de cierre. Uno vino impreso con la puerta, otro lo pegó el encargado del edificio, y otro se escribió recién, al abrir.", "On the door of the club there are three signs with the closing time. One came printed with the door, another was put up by the building manager, and another was written just now, on opening.", { a: B(20, 70, 190, 60, "20:00", "", ["impreso", "printed"]), b: B(225, 70, 190, 60, "21:00", "", ["del edificio", "of the building"]), c: B(430, 70, 190, 60, "22:00", "", ["de recién", "from just now"]) }],
    ["No coinciden. ¿A cuál le hacés caso?", "They do not agree. Which one do you follow?", Q("?")],
    ["Al de recién: lo escribió quien sabía cómo iba a ser hoy. Pisa a los otros dos, y nadie los tiene que borrar.", "The one from just now: whoever wrote it knew how today was going to be. It overrides the other two, and nobody has to erase them.", { a: B(20, 70, 190, 60, "20:00", "dim", ["impreso", "printed"]), b: B(225, 70, 190, 60, "21:00", "dim", ["del edificio", "of the building"]), c: B(430, 70, 190, 60, "22:00", "ok", ["de recién", "from just now"]), q: null }],
    ["Boot hace lo mismo: el archivo del jar, encima las variables de entorno, y encima de ellas la línea de comandos.", "Boot does the same: the file in the jar, over it the environment variables, and over them the command line.", { a: B(20, 70, 190, 60, ["archivo del jar", "file in the jar"], "dim"), b: B(225, 70, 190, 60, ["entorno", "environment"], "dim"), c: B(430, 70, 190, 60, ["línea de comandos", "command line"], "ok"), ...Q(["la última pisa a las anteriores", "the last one overrides the others"], "ok") }],
  ];
})();
