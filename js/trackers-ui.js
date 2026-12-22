/* Monta o painel de coletáveis ao lado da imagem, a partir de js/trackers.js. */
(function () {
  "use strict";

  const host = document.getElementById("trackers");
  if (!host || typeof TRACKERS === "undefined" || !window.Checklist) return;

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* Procura um vídeo em js/guides.js pelo id (para mostrar o link do guia) */
  function findGuide(id) {
    if (!id || typeof GUIDES === "undefined") return null;
    for (const g of GUIDES) {
      const v = g.videos.find(x => x.id === id);
      if (v) return { title: v.title, channel: g.channel, id };
    }
    return null;
  }

  const refreshers = [];

  TRACKERS.forEach(t => {
    const keyOf = n => `${t.id}-${n}`;
    const allKeys = [];
    t.groups.forEach(g => g.items.forEach(([n]) => allKeys.push(keyOf(n))));

    /* ----- Cabeçalho ----- */
    const card = el("section", "tracker");
    const head = el("div", "t-head");
    head.appendChild(el("h2", "", t.title));
    const count = el("span", "t-count");
    head.appendChild(count);
    card.appendChild(head);

    const bar = el("div", "t-bar");
    const fill = document.createElement("div");
    bar.appendChild(fill);
    card.appendChild(bar);

    const guide = findGuide(t.guideId);
    if (guide) {
      const a = el("a", "t-guide", `▶ Guia em vídeo: ${guide.title} (canal ${guide.channel})`);
      a.href = "https://youtu.be/" + guide.id;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      card.appendChild(a);
    }

    /* ----- Filtro "só as que faltam" ----- */
    let onlyMissing = false;
    const filter = el("label", "t-filter");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.addEventListener("change", () => { onlyMissing = cb.checked; refresh(); });
    filter.appendChild(cb);
    filter.appendChild(document.createTextNode("Mostrar só as que faltam"));
    card.appendChild(filter);

    /* ----- Grupos e itens ----- */
    const groupViews = [];
    t.groups.forEach(g => {
      const wrap = el("div", "t-groupwrap");
      const gh = el("div", "t-group");
      const gTitle = el("span", "", g.label);
      const gCount = el("b");
      gh.appendChild(gTitle);
      gh.appendChild(gCount);
      wrap.appendChild(gh);

      const buttons = g.items.map(([n, place]) => {
        const b = el("button", "t-item");
        b.type = "button";
        b.appendChild(el("span", "t-num", String(n).padStart(2, "0")));
        b.appendChild(el("span", "t-place", place));
        b.appendChild(el("span", "t-mark", "✔"));
        b.addEventListener("click", () => Checklist.toggle(keyOf(n)));
        wrap.appendChild(b);
        return { b, key: keyOf(n) };
      });

      card.appendChild(wrap);
      groupViews.push({ wrap, gCount, buttons });
    });

    const empty = el("p", "t-empty", "Todas coletadas!");
    empty.hidden = true;
    card.appendChild(empty);

    /* ----- Atualiza tudo conforme o progresso ----- */
    function refresh() {
      const done = allKeys.filter(k => Checklist.isChecked(k)).length;
      count.textContent = `${done}/${allKeys.length}`;
      fill.style.width = (allKeys.length ? done / allKeys.length * 100 : 0) + "%";

      let visibleTotal = 0;
      groupViews.forEach(gv => {
        let gDone = 0, gVisible = 0;
        gv.buttons.forEach(({ b, key }) => {
          const on = Checklist.isChecked(key);
          if (on) gDone++;
          b.classList.toggle("done", on);
          b.setAttribute("aria-pressed", String(on));
          b.hidden = onlyMissing && on;
          if (!b.hidden) gVisible++;
        });
        gv.gCount.textContent = `${gDone}/${gv.buttons.length}`;
        gv.wrap.hidden = gVisible === 0;
        visibleTotal += gVisible;
      });
      empty.hidden = visibleTotal !== 0;
    }

    refreshers.push(refresh);
    host.appendChild(card);
  });

  function refreshAll() { refreshers.forEach(fn => fn()); }
  Checklist.onChange(refreshAll);
  refreshAll();

  /* ----- Mantém o painel logo abaixo do cabeçalho fixo ----- */
  const header = document.querySelector("header");
  function setHeaderVar() {
    document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  setHeaderVar();
  window.addEventListener("resize", setHeaderVar);
  if (window.ResizeObserver) new ResizeObserver(setHeaderVar).observe(header);
})();