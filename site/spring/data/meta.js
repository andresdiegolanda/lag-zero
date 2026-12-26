// What the content files of the Spring course fill, the ranks, and what a round says after an answer. The shapes are in docs/site-contract.md.
// This file loads before the questions. What each section holds is in guide.js, and how many questions it takes, in course.js.
window.KQ = [];
window.FORMS = { A: [], B: [] };
window.CARDS = []; window.CARD_ANIM = {}; window.PRU_AT = { cards: {} };
// A flashcard. key, value and note are [spanish, english]; s: its section; p: the scene that explains it; v: its animation; src: its sources.
// The progress is stored under the Spanish key: once the course is open, a key does not change.
window.CARD = ({ key, value, note, s, p, v, src }) => {
  const card = [key[0], value[0], note[0], s, note[1], value[1], key[1]];
  card.src = src; window.CARDS.push(card); window.CARD_ANIM[key[0]] = v; window.PRU_AT.cards[key[0]] = p;
};
// Rank: [XP from which it holds, name in Spanish, name in English].
window.RANKS = [[0, "Clase suelta", "Plain class"], [150, "Bean definition", "Bean definition"], [400, "Bean instanciado", "Instantiated bean"], [800, "Dependencias inyectadas", "Dependencies injected"], [1400, "Bean con proxy", "Proxied bean"], [2200, "Singleton listo", "Singleton ready"], [3200, "Contexto levantado", "Context refreshed"], [4500, "Aplicación en producción", "Application in production"]];
// What a round says after a right answer and after a wrong one, [spanish, english].
window.SAYS = {
  ok: [["Bean creado e inyectado.", "Bean created and injected."], ["Commit.", "Commit."], ["200 OK.", "200 OK."], ["Test en verde.", "Green test."], ["Esta ya no suma lag.", "This one no longer adds lag."]],
  ko: [["NoSuchBeanDefinitionException: esta no apareció.", "NoSuchBeanDefinitionException: this one was not found."], ["Rollback. A repasarla.", "Rollback. Back to review."], ["403: esta no pasó.", "403: this one did not get through."], ["Test en rojo.", "Red test."]],
};
