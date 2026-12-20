/* ============================================================
   SALVAMENTO DO PROGRESSO
   Tudo que o site guarda no navegador passa por aqui.

   REGRA DE OURO: a chave KEY_PROGRESS abaixo NUNCA deve mudar.
   Se o formato dos dados mudar no futuro, aumente SCHEMA e
   escreva a conversão em upgradeSchema() — nunca troque a chave.
   ============================================================ */
const Progress = (function () {
  "use strict";

  const APP_ID       = "silksong-checklist";
  const SCHEMA       = 1;
  const KEY_PROGRESS = "silksong-checklist:progress";          // definitiva
  const KEY_BACKUP   = "silksong-checklist:progress-backup";   // cópia do salvamento anterior
  const KEY_POS      = "silksong-checklist:positions";

  /* Versões antigas do site: o progresso delas é recuperado uma única vez.
     Os dados antigos NÃO são apagados. */
  const LEGACY = [
    { name: "v1", key: "silksong-checklist-v1", convert: fromV1 },
    { name: "v2", key: "silksong-checklist-v2", convert: identity },
    { name: "v3", key: "silksong-checklist-v3", convert: identity }
  ];

  let current = null;

  /* ---------- Utilitários ---------- */
  function readJSON(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (e) { return null; }
  }

  function identity(obj) {
    const out = {};
    Object.keys(obj || {}).forEach(k => { if (obj[k]) out[k] = true; });
    return out;
  }

  /* A v1 usava outros ids. Converte para o formato atual (grupo-posição). */
  function fromV1(old) {
    const out = {};
    // na v1 a grade de crests era lida linha a linha; agora é coluna a coluna
    const crestMap = { 1: 1, 2: 4, 3: 2, 4: 5, 5: 3, 6: 6 };

    Object.keys(old || {}).forEach(k => {
      if (!old[k]) return;
      const m = k.match(/^([a-z]+)-(\d+)$/);
      if (!m) return;
      const p = m[1], n = parseInt(m[2], 10);

      switch (p) {
        case "mask": case "spool": case "red": case "blue": case "yellow":
          out[`${p}-${n}`] = true; break;
        case "topc": case "kunai":
          out[`needle-${n}`] = true; break;
        case "row":
          out[`ability-${n}`] = true; break;
        case "needle":                       // na v1, "needle" eram os crests
          if (crestMap[n]) out[`crest-${crestMap[n]}`] = true; break;
        case "crest":                        // na v1, "crest" eram bolsa + kit (1-4 e 5-8)
          out[n <= 4 ? `pouch-${n}` : `kit-${n - 4}`] = true; break;
        case "white":                        // na v1: 1-6 skills, 7-9 hearts
          out[n <= 6 ? `skill-${n}` : `heart-${n - 6}`] = true; break;
      }
    });
    return out;
  }

  function looksLikeV1(obj) {
    return Object.keys(obj || {}).some(k => /^(row|topc|kunai|white)-/.test(k));
  }

  function emptyStore() {
    return { app: APP_ID, schema: SCHEMA, migrated: {}, checked: {} };
  }

  /* Quando o formato mudar no futuro, adicione um passo aqui, por exemplo:
       if (store.schema < 2) { ...transforma store.checked...; store.schema = 2; } */
  function upgradeSchema(store) {
    store.schema = SCHEMA;
    return store;
  }

  function write(store) {
    try {
      const prev = localStorage.getItem(KEY_PROGRESS);
      if (prev) localStorage.setItem(KEY_BACKUP, prev);
      localStorage.setItem(KEY_PROGRESS, JSON.stringify(store));
    } catch (e) {
      console.warn("Não foi possível salvar o progresso:", e);
    }
  }

  /* ---------- Progresso ---------- */
  function loadChecked() {
    // pede ao navegador para não apagar os dados do site automaticamente
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();

    let store = readJSON(KEY_PROGRESS) || readJSON(KEY_BACKUP) || emptyStore();
    if (!store.checked || typeof store.checked !== "object") store.checked = {};
    if (!store.migrated || typeof store.migrated !== "object") store.migrated = {};
    store = upgradeSchema(store);

    let recovered = 0;
    LEGACY.forEach(l => {
      if (store.migrated[l.name]) return;           // cada versão antiga é migrada uma vez só
      const old = readJSON(l.key);
      if (old && typeof old === "object") {
        const converted = l.convert(old);
        Object.keys(converted).forEach(k => {
          if (!store.checked[k]) { store.checked[k] = true; recovered++; }
        });
      }
      store.migrated[l.name] = true;
    });

    current = store;
    write(store);
    return { checked: store.checked, recovered };
  }

  function saveChecked(checked) {
    if (!current) current = emptyStore();
    current.checked = checked;
    write(current);
  }

  /* ---------- Posições calibradas (separadas do progresso) ---------- */
  function loadPositions(layoutVersion) {
    const data = readJSON(KEY_POS);
    return data && data.layout === layoutVersion && data.pos ? data.pos : {};
  }

  function savePositions(pos, layoutVersion) {
    try { localStorage.setItem(KEY_POS, JSON.stringify({ layout: layoutVersion, pos })); }
    catch (e) { console.warn("Não foi possível salvar as posições:", e); }
  }

  function clearPositions() {
    try { localStorage.removeItem(KEY_POS); } catch (e) {}
  }

  /* ---------- Exportar / importar ---------- */
  function buildExport(checked) {
    return JSON.stringify({
      app: APP_ID,
      schema: SCHEMA,
      exportedAt: new Date().toISOString(),
      checked
    }, null, 2);
  }

  function parseImport(text) {
    const data = JSON.parse(text);
    const checked = (data && data.checked) || {};
    if (data.schema) return identity(checked);                       // formato atual
    return looksLikeV1(checked) ? fromV1(checked) : identity(checked); // arquivos de versões antigas
  }

  return { loadChecked, saveChecked, loadPositions, savePositions, clearPositions, buildExport, parseImport };
})();