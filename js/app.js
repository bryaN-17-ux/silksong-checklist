/* Lógica principal: monta os marcadores, mostra progresso, calibra e exporta. */
(function () {
  "use strict";

  const stage = document.getElementById("stage");

  /* ---------- Transforma GROUPS em uma lista de itens ---------- */
  const items = [];
  GROUPS.forEach(g => {
    const half = g.w / 2;
    g.items.forEach(([name, x, y], i) => {
      const n = i + 1;
      items.push({
        id:    `${g.id}-${n}`,
        key:   g.twinOf ? `${g.twinOf}-${n}` : `${g.id}-${n}`,   // chave do progresso (grupo + posição)
        twin:  !!g.twinOf,
        group: g.id,
        label: g.label,
        name, x, y,
        w: g.w,
        h: g.h,
        shape: !!g.shape,
        left:  g.left  !== undefined ? g.left  : half,
        right: g.right !== undefined ? g.right : half,
        mark:  g.mark || "right"
      });
    });
  });

  /* ---------- Estado salvo ---------- */
  const loaded = Progress.loadChecked();
  let checked = loaded.checked;

  const defaultPos = {};
  items.forEach(it => { defaultPos[it.id] = { x: it.x, y: it.y }; });

  const savedPos = Progress.loadPositions(LAYOUT_VERSION);
  items.forEach(it => {
    if (savedPos[it.id]) { it.x = savedPos[it.id].x; it.y = savedPos[it.id].y; }
  });

  function saveChecks() { Progress.saveChecked(checked); }
  function savePositions() {
    const out = {};
    items.forEach(i => { out[i.id] = { x: i.x, y: i.y }; });
    Progress.savePositions(out, LAYOUT_VERSION);
  }

  /* ---------- Marcadores ---------- */
  const byKey = {};
  let calibrating = false;

  function place(el, it) {
    el.style.left   = ((it.x - it.left) / IMG_W * 100) + "%";
    el.style.top    = ((it.y - it.h / 2) / IMG_H * 100) + "%";
    el.style.width  = ((it.left + it.right) / IMG_W * 100) + "%";
    el.style.height = (it.h / IMG_H * 100) + "%";
  }

  function setChecked(key, value) {
    if (value) checked[key] = true; else delete checked[key];
    (byKey[key] || []).forEach(el => el.classList.toggle("checked", !!value));
  }

  function toImageCoords(e) {
    const r = stage.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width  * IMG_W,
      y: (e.clientY - r.top)  / r.height * IMG_H
    };
  }

  /* ---------- API para outros painéis (pulgas, máscaras, carretéis...) ---------- */
  const listeners = [];
  function notify() {
    listeners.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
  }

  // Aplica várias mudanças de uma vez: { "chave": true/false, ... }
  function apply(changes) {
    let any = false;
    Object.keys(changes).forEach(k => {
      const v = !!changes[k];
      if (!!checked[k] !== v) { setChecked(k, v); any = true; }
    });
    if (any) {
      saveChecks();
      updateProgress();
      notify();
    }
  }

  window.Checklist = {
    isChecked: key => !!checked[key],
    toggle: key => apply({ [key]: !checked[key] }),
    apply,
    onChange: fn => { listeners.push(fn); }
  };

  items.forEach(it => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hot"
      + (it.shape ? " shape" : "")
      + ((it.left + it.right) > it.w + 4 && !it.shape ? " wide" : "")
      + (it.mark === "left" ? " mark-left" : "");
    b.setAttribute("aria-label", it.name);
    place(b, it);
    if (checked[it.key]) b.classList.add("checked");

    it.el = b;
    (byKey[it.key] = byKey[it.key] || []).push(b);

    let dragging = false, moved = false, offX = 0, offY = 0;

    b.addEventListener("pointerenter", e => Tooltip.show(it.name, e));
    b.addEventListener("pointerleave", Tooltip.hide);

    b.addEventListener("click", e => {
      if (calibrating) return;
      setChecked(it.key, !checked[it.key]);
      saveChecks();
      updateProgress();
      Tooltip.show(it.name, e);
    });

    // Arrastar (somente no modo calibrar)
    b.addEventListener("pointerdown", e => {
      if (!calibrating) return;
      const p = toImageCoords(e);
      offX = p.x - it.x;
      offY = p.y - it.y;
      dragging = true;
      moved = false;
      b.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    b.addEventListener("pointermove", e => {
      if (Tooltip.isOpen()) Tooltip.move(e);
      if (!dragging) return;
      const p = toImageCoords(e);
      it.x = Math.round(p.x - offX);
      it.y = Math.round(p.y - offY);
      place(b, it);
      moved = true;
    });

    b.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      if (moved) savePositions();
    });

    stage.appendChild(b);
  });

  /* ---------- Progresso (somente os itens da imagem) ---------- */
  function updateProgress() {
    const real = items.filter(i => !i.twin);
    const total = real.length;
    const done = real.filter(i => checked[i.key]).length;
    const pct = total ? Math.round(done / total * 100) : 0;

    document.getElementById("total").textContent = `${done} / ${total} (${pct}%)`;
    document.getElementById("fill").style.width = pct + "%";

    const groups = {};
    real.forEach(i => {
      groups[i.label] = groups[i.label] || { d: 0, t: 0 };
      groups[i.label].t++;
      if (checked[i.key]) groups[i.label].d++;
    });

    document.getElementById("sections").innerHTML = Object.entries(groups)
      .map(([name, g]) => `<span>${name}: <b>${g.d}/${g.t}</b></span>`)
      .join("");
  }

  /* ---------- Botões ---------- */
  const btnCal = document.getElementById("btnCal");
  const btnCopy = document.getElementById("btnCopy");
  const btnResetPos = document.getElementById("btnResetPos");

  btnCal.addEventListener("click", () => {
    calibrating = !calibrating;
    document.body.classList.toggle("calibrating", calibrating);
    btnCal.classList.toggle("on", calibrating);
    btnCal.textContent = calibrating ? "Sair da calibração" : "Modo calibrar";
    btnCopy.hidden = btnResetPos.hidden = !calibrating;
  });

  // Gera as linhas prontas para colar dentro de js/items.js
  btnCopy.addEventListener("click", async () => {
    const lines = [];
    GROUPS.forEach(g => {
      lines.push(`// ${g.label} (${g.id})`);
      items.filter(i => i.group === g.id)
           .forEach(i => lines.push(`["${i.name}", ${i.x}, ${i.y}],`));
      lines.push("");
    });
    const txt = lines.join("\n");
    try {
      await navigator.clipboard.writeText(txt);
      alert("Coordenadas copiadas! Cole os valores em js/items.js.");
    } catch (e) {
      prompt("Copie as coordenadas:", txt);
    }
  });

  btnResetPos.addEventListener("click", () => {
    if (!confirm("Restaurar as posições originais dos marcadores? (O progresso não é afetado.)")) return;
    items.forEach(i => { i.x = defaultPos[i.id].x; i.y = defaultPos[i.id].y; place(i.el, i); });
    Progress.clearPositions();
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    if (!confirm("Zerar TODO o progresso (imagem e painel lateral)? Isso não pode ser desfeito.\n\nDica: use \"Exportar progresso\" antes para guardar um backup.")) return;
    Object.keys(checked).forEach(k => setChecked(k, false));
    checked = {};
    saveChecks();
    updateProgress();
    notify();
  });

  document.getElementById("btnExport").addEventListener("click", () => {
    const blob = new Blob([Progress.buildExport(checked)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "silksong-progresso.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  const fileIn = document.getElementById("fileIn");
  document.getElementById("btnImport").addEventListener("click", () => fileIn.click());
  fileIn.addEventListener("change", () => {
    const f = fileIn.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const incoming = Progress.parseImport(reader.result);
        // o arquivo importado substitui o progresso atual
        Object.keys(checked).forEach(k => { if (!incoming[k]) setChecked(k, false); });
        Object.keys(incoming).forEach(k => setChecked(k, true));
        saveChecks();
        updateProgress();
        notify();
      } catch (e) {
        alert("Arquivo inválido.");
      }
    };
    reader.readAsText(f);
    fileIn.value = "";
  });

  /* ---------- Início ---------- */
  updateProgress();
  if (loaded.recovered > 0) {
    alert(`Progresso anterior recuperado: ${loaded.recovered} item(ns) foram restaurados das versões antigas do site.`);
  }
})();