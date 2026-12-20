/* Etiqueta que mostra o nome do item ao passar o mouse (ou tocar no celular). */
const Tooltip = (function () {
  "use strict";

  const el = document.getElementById("tip");
  let timer = null;

  function move(e) {
    const pad = 14;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let left = e.clientX + pad;
    let top = e.clientY + pad + 4;

    if (left + w > window.innerWidth - 6)  left = e.clientX - w - pad;
    if (top + h > window.innerHeight - 6)  top = e.clientY - h - pad;

    el.style.left = Math.max(6, left) + "px";
    el.style.top = Math.max(6, top) + "px";
  }

  function hide() {
    clearTimeout(timer);
    el.style.display = "none";
  }

  function show(text, e) {
    clearTimeout(timer);
    el.textContent = text;
    el.style.display = "block";
    move(e);
    // no celular não existe "mouse saiu": some sozinho
    if (e.pointerType === "touch") timer = setTimeout(hide, 1800);
  }

  function isOpen() { return el.style.display === "block"; }

  return { show, move, hide, isOpen };
})();