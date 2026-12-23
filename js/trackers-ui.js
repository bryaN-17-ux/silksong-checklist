/* Monta o painel de coletáveis (em abas) ao lado da imagem, a partir de js/trackers.js. */
(function () {
  "use strict";

  const host = document.getElementById("trackers");
  if (!host || typeof TRACKERS === "undefined" || !window.Checklist) return;

  const UI_KEY = "silksong-checklist:ui";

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

  /* Lembra a última aba aberta */
  function loadTab() {
    try { return JSON.parse(localStorage.getItem(UI_KEY) || "{}").tab || null; }
    catch (e) { return null; }
  }
  function saveTab(id) {
    try { localStorage.setItem(UI_KEY, JSON.stringify({ tab: id })); } catch (e) {}
  }

  const tabsBar = el("div", "t-tabs");
  tabsBar.setAttribute("role", "tablist");
  host.appendChild(tabsBar);

  const views = [];

  TRACKERS.forEach(t => {
    const keyOf = n => `${t.id}-${n}`;
    const allKeys = [];
    t.groups.forEach(g => g.items.forEach(([n]) => allKeys.push(keyOf(n))));

    /* ----- Aba ----- */
    const tabBtn = el("button", "t-tab");
    tabBtn.type = "button";
    tabBtn.setAttribute("role", "tab");
    tabBtn.appendChild(el("span", "t-tab-name", t.tab || t.title));
    const tabCount = el("span", "t-tab-count");
    tabBtn.appendChild(tabCount);
    tabBtn.addEventListener("click", () => select(t.id));
    tabsBar.appendChild(tabBtn);

    /* ----- Cartão: cabeçalho ----- */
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

    /* Linha "Máscaras completas: 2/5" (somente se houver combine) */
    let combo = null;
    if (t.combine) {
      combo = el("p", "t-combo");
      card.appendChild(combo);
    }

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
    filter.appendChild(document.createTextNode("Mostrar só os que faltam"));
    card.appendChild(filter);

    /* ----- Grupos e itens ----- */
    const groupViews = [];
    t.groups.forEach(g => {
      const wrap = el("div", "t-groupwrap");

      let gCount = null;
      if (g.label) {
        const gh = el("div", "t-group");
        gh.appendChild(el("span", "", g.label));
        gCount = el("b");
        gh.appendChild(gCount);
        wrap.appendChild(gh);
      }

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

    const empty = el("p", "t-empty", "Tudo coletado!");
    empty.hidden = true;
    card.appendChild(empty);

    /* ----- Marcação automática (ex.: 4 fragmentos = 1 máscara inteira) ----- */
    let syncing = false;
    function sync() {
      const c = t.combine;
      if (!c || syncing) return;
      syncing = true;
      try {
        const done = allKeys.filter(k => Checklist.isChecked(k)).length;
        const full = Math.min(Math.floor(done / c.size), c.targetCount);
        const changes = {};

        for (let n = 1; n <= c.targetCount; n++) {
          const target = `${c.targetId}-${n}`;   // item da imagem (ex.: "mask-3")
          const flag   = `auto:${target}`;        // lembra que foi o site que marcou
          if (n <= full) {
            if (!Checklist.isChecked(target)) { changes[target] = true; changes[flag] = true; }
          } else if (Checklist.isChecked(flag)) {
            // só desfaz o que o próprio site marcou; marcações manuais nunca são tocadas
            changes[target] = false;
            changes[flag] = false;
          }
        }
        Checklist.apply(changes);
      } finally {
        syncing = false;
      }
    }

    /* ----- Atualiza tudo conforme o progresso ----- */
    function refresh() {
      sync();

      const done = allKeys.filter(k => Checklist.isChecked(k)).length;
      count.textContent = `${done}/${allKeys.length}`;
      tabCount.textContent = `${done}/${allKeys.length}`;
      fill.style.width = (allKeys.length ? done / allKeys.length * 100 : 0) + "%";

      if (combo && t.combine) {
        const c = t.combine;
        const full = Math.min(Math.floor(done / c.size), c.targetCount);
        if (full >= c.targetCount) {
          combo.textContent = `${c.label}: ${full}/${c.targetCount} — tudo completo!`;
        } else {
          const rest = done % c.size;
          combo.textContent = `${c.label}: ${full}/${c.targetCount}`
            + (rest ? ` (próximo: ${rest}/${c.size})` : "");
        }
      }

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
        if (gv.gCount) gv.gCount.textContent = `${gDone}/${gv.buttons.length}`;
        gv.wrap.hidden = gVisible === 0;
        visibleTotal += gVisible;
      });
      empty.hidden = visibleTotal !== 0;
    }

    views.push({ t, card, tabBtn, refresh });
    host.appendChild(card);
  });

  /* ----- Troca de abas ----- */
  function select(id) {
    views.forEach(v => {
      const on = v.t.id === id;
      v.card.hidden = !on;
      v.tabBtn.classList.toggle("active", on);
      v.tabBtn.setAttribute("aria-selected", String(on));
    });
    saveTab(id);
  }

  const savedTab = loadTab();
  select(views.some(v => v.t.id === savedTab) ? savedTab : views[0].t.id);

  function refreshAll() { views.forEach(v => v.refresh()); }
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