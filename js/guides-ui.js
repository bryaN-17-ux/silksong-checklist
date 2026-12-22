/* Monta o painel de guias em vídeo a partir de js/guides.js. */
(function () {
  "use strict";

  const toggle = document.getElementById("guideToggle");
  const panel  = document.getElementById("guidePanel");
  const close  = document.getElementById("guideClose");
  const list   = document.getElementById("guideList");

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* ---------- Monta a lista ---------- */
  GUIDES.forEach(group => {
    const section = el("section", "guide-channel");

    const h3 = el("h3", "", "Canal: " + group.channel);
    h3.appendChild(el("small", "", "Todos os créditos do conteúdo são de " + group.channel));
    section.appendChild(h3);

    group.videos.forEach(v => {
      const a = el("a", "guide-item");
      a.href = "https://youtu.be/" + v.id;      // link limpo, sem parâmetros de rastreamento
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", `${v.title} — vídeo de ${group.channel} no YouTube`);

      a.appendChild(el("span", "guide-title", v.title));
      a.appendChild(el("span", "guide-goal", v.goal));
      a.appendChild(el("span", "guide-go", "▶ Assistir no canal " + group.channel));
      section.appendChild(a);
    });

    list.appendChild(section);
  });

  /* ---------- Abrir / fechar ---------- */
  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
})();