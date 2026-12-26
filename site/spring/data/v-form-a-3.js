// The animations of the questions of q-form-a-3.js. The format is in site/engine/anim.js. The name of each one starts with fa and the place of its
// question in the form: fa24- for the first one of the file, and so on up to fa39-.
// An exam shows them whole, in its correction. They have a tip all the same, because every animation has the same shape.
(() => {
  const { B, Q } = window.AK, D = window.ANIM;

  D["fa24-two-tabs"] = [2,
    ["Bruno tiene una cuenta abierta en el bar del club. Le invita un jugo a Carla, y pide que ese jugo vaya en una cuenta aparte.", "Bruno has a tab open at the bar of the club. He buys Carla a juice, and asks for that juice to go on a separate tab.", { b: B(40, 50, 250, 60, ["cuenta de Bruno", "Bruno's tab"], "gold", ["abierta", "open"]), c: B(350, 50, 250, 60, ["cuenta aparte", "separate tab"], "hot", ["un jugo", "one juice"]) }],
    ["La cuenta aparte se cobra y se cierra. Después Bruno discute la suya, y el bar la anula entera. ¿Qué pasa con el jugo?", "The separate tab is charged and closed. Then Bruno disputes his, and the bar cancels all of it. What happens to the juice?", { c: B(350, 50, 250, 60, ["cuenta aparte", "separate tab"], "hot", ["cerrada", "closed"]), b: B(40, 50, 250, 60, ["cuenta de Bruno", "Bruno's tab"], "bad", ["anulada", "cancelled"]), ...Q("?", "hot", 165) }],
    ["Queda cobrado. Cuando Bruno discutió, esa cuenta ya estaba cerrada, y no era parte de la suya.", "It stays charged. When Bruno disputed, that tab was already closed, and it was no part of his.", { c: B(350, 50, 250, 60, ["cuenta aparte", "separate tab"], "ok", ["cobrada", "charged"]), q: null }],
    ["Con REQUIRES_NEW pasa eso: la de afuera espera, la nueva hace commit por su cuenta, y un rollback posterior no la alcanza.", "That is what happens with REQUIRES_NEW: the outer one waits, the new one commits on its own, and a later rollback does not reach it.", { b: B(40, 50, 250, 60, "REQUIRED", "bad", "rollback"), c: B(350, 50, 250, 60, "REQUIRES_NEW", "ok", "commit"), ...Q(["dos transacciones, dos finales", "two transactions, two endings"], "ok", 165) }],
  ];
})();
