// The animations of the flashcards of cards.js. The format is in site/engine/anim.js. The name of each one starts with c-.
// The tip of a flashcard gives a reason to remember the value, and then shows some candidates, with the right one among them.
(() => {
  const { chain, card } = window.AK, D = window.ANIM;

  D["c-scope"] = card(chain([["feeService", "feeService"], ["feeRepository", "feeRepository", "gold", ["¿cuántos?", "how many?"]], ["bookingService", "bookingService"]], { y: 40 }), ["prototype", "request", "session", "singleton"], 3,
    ["Un repositorio no guarda nada de quien lo llama: le da lo mismo atender a uno o a mil.", "A repository keeps nothing of whoever calls it: serving one or a thousand is the same to it."],
    ["La mayoría de los beans son así. ¿Qué conviene que pase si nadie dice nada?", "Most beans are like that. What had better happen if nobody says anything?"],
    ["Que haya uno solo y lo compartan todos: singleton.", "That there is only one and everybody shares it: singleton."]);
  D["c-propagation"] = card(chain([["cobrar", "collect", "gold", ["con transacción", "in a transaction"]], ["avisar", "notify", "hot", "@Transactional"]], { y: 40 }), ["REQUIRES_NEW", "MANDATORY", "REQUIRED", "NESTED"], 2,
    ["Un método con @Transactional llama a otro que también la tiene. Lo común es que sean dos partes de un mismo trabajo: o queda todo, o no queda nada.", "A method with @Transactional calls another one that has it too. Usually they are two parts of one job: either all of it stays, or nothing does."],
    ["El segundo también se puede llamar solo, sin nada abierto. ¿Con qué valor comparte la transacción que haya, y también anda sin ninguna?", "The second one can also be called on its own, with nothing open. With which value does it share the transaction there is, and also work without one?"],
    ["REQUIRED: necesita una transacción, y usa la que hay o abre una.", "REQUIRED: it needs a transaction, and uses the one there is or opens one."]);
})();
