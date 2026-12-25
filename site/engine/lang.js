// The language of the reader and the helper that builds a page. Every page loads this file first, the main page included.
// Language: the one chosen before in this browser. If there is none, the one of the browser (Spanish if it starts with "es", English otherwise).
// All the courses share this key.
window.LANG_KEY = "lagzero.lang";
window.LANG = (() => {
  try { const s = localStorage.getItem(window.LANG_KEY); if (s === "es" || s === "en") return s; } catch (e) { /* no storage */ }
  return String(navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
})();
// t(spanish, english) returns the text of the active language. It is called when drawing, never when loading, so that a change of language shows at once.
window.t = (es, en) => window.LANG === "en" ? en : es;
window.el = (t, a = {}, ...k) => {
  const e = document.createElement(t);
  for (const [x, v] of Object.entries(a)) {
    if (x === "class") e.className = v;
    else if (x.startsWith("on")) e.addEventListener(x.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(x, v === true ? "" : v);
  }
  for (const c of k.flat(3)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
};
// The language switch of the header. onChange draws the page again.
window.langSwitch = onChange => {
  const buttons = [...document.querySelectorAll("#lang button")];
  const paint = () => { document.documentElement.lang = window.LANG; buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === window.LANG))); };
  buttons.forEach(b => b.addEventListener("click", () => {
    if (b.dataset.l === window.LANG) return;
    window.LANG = b.dataset.l; try { localStorage.setItem(window.LANG_KEY, window.LANG); } catch (e) { /* no storage */ }
    paint(); onChange();
  }));
  paint();
};
