/* ============================================================
   DADOS DO CHECKLIST
   Cada item: ["Nome que aparece ao passar o mouse", x, y]
   x, y = centro do círculo na imagem original (688 x 1024)

   ⚠️ REGRAS PARA NÃO PERDER O PROGRESSO DE QUEM USA O SITE ⚠️
   O progresso é salvo pelo "id do grupo + POSIÇÃO do item na lista".
   Por isso:
     ✅ PODE: trocar o nome, mudar x/y, mudar w/h/left/right.
     ✅ PODE: adicionar itens NOVOS no FINAL da lista de um grupo.
     ❌ NÃO PODE: reordenar linhas, apagar linhas do meio ou
                  trocar o "id" de um grupo.

   Opções de cada grupo:
     w, h     tamanho do marcador
     left     quanto a área clicável se estende para a esquerda do x
     right    quanto se estende para a direita (inclui o ícone ao lado)
     mark     lado em que aparece o ✔ ("right" padrão, ou "left")
     shape    true = área retangular arredondada (para desenhos sem círculo)
     twinOf   marca o mesmo item de outro grupo (ex.: desenho da agulha)
   ============================================================ */

const IMG_W = 688;
const IMG_H = 1024;

/* Aumente este número SOMENTE se você refizer as coordenadas padrão e quiser
   que as posições calibradas salvas no navegador sejam descartadas.
   (O progresso marcado NUNCA é afetado por este número.) */
const LAYOUT_VERSION = 1;

const GROUPS = [

  /* ---------- Topo esquerdo ---------- */
  { id: "mask", label: "Máscaras", w: 36, h: 46, shape: true, items: [
    ["Máscara 1/5", 108, 62],
    ["Máscara 2/5", 150, 62],
    ["Máscara 3/5", 191, 62],
    ["Máscara 4/5", 233, 62],
    ["Máscara 5/5", 274, 62]
  ]},

  { id: "spool", label: "Carretéis de Seda", w: 38, h: 46, shape: true, items: [
    ["Carretel de Seda 1/9", 108, 115],
    ["Carretel de Seda 2/9", 149, 115],
    ["Carretel de Seda 3/9", 190, 115],
    ["Carretel de Seda 4/9", 232, 115],
    ["Carretel de Seda 5/9", 274, 115],
    ["Carretel de Seda 6/9", 316, 115],
    ["Carretel de Seda 7/9", 357, 115],
    ["Carretel de Seda 8/9", 399, 115],
    ["Carretel de Seda 9/9", 440, 115]
  ]},

  /* ---------- Topo direito: upgrades da agulha ---------- */
  { id: "needle", label: "Upgrades da Agulha", w: 38, h: 38, items: [
    ["Sharpened Needle",  488, 64],
    ["Shining Needle",    533, 64],
    ["Hivesteel Needle",  577, 64],
    ["Pale Steel Needle", 622, 64]
  ]},

  // Desenhos das agulhas: marcam o mesmo item do círculo acima
  { id: "needle-art", label: "Agulhas (desenho)", twinOf: "needle", w: 30, h: 170, shape: true, items: [
    ["Sharpened Needle",  488, 175],
    ["Shining Needle",    533, 175],
    ["Hivesteel Needle",  577, 175],
    ["Pale Steel Needle", 622, 175]
  ]},

  /* ---------- Habilidades (as 8 que contam para o 100%) ---------- */
  { id: "ability", label: "Habilidades", w: 36, h: 36, left: 70, right: 18, items: [
    ["Swift Step",    115, 173],
    ["Clawline",      211, 173],
    ["Needolin",      307, 173],
    ["Sylphsong",     406, 173],
    ["Needle Strike", 115, 220],
    ["Silk Soar",     211, 220],
    ["Cling Grip",    307, 220],
    ["Everbloom",     406, 220]
  ]},

  /* ---------- Crests (ícone fica à direita do círculo) ---------- */
  { id: "crest", label: "Crests", w: 38, h: 38, left: 18, right: 160, mark: "left", items: [
    ["Wanderer Crest",   70, 280],
    ["Beast Crest",      70, 326],
    ["Reaper Crest",     70, 375],
    ["Witch Crest",     261, 280],
    ["Architect Crest", 261, 326],
    ["Shaman Crest",    261, 375]
  ]},

  /* ---------- Bolsa e kit de ferramentas ---------- */
  { id: "pouch", label: "Tool Pouch", w: 38, h: 38, items: [
    ["Tool Pouch 1/4", 482, 313],
    ["Tool Pouch 2/4", 525, 313],
    ["Tool Pouch 3/4", 568, 313],
    ["Tool Pouch 4/4", 610, 313]
  ]},

  { id: "kit", label: "Crafting Kit", w: 38, h: 38, items: [
    ["Crafting Kit 1/4", 482, 361],
    ["Crafting Kit 2/4", 525, 361],
    ["Crafting Kit 3/4", 568, 361],
    ["Crafting Kit 4/4", 610, 361]
  ]},

  /* ---------- Ferramentas vermelhas (18) ---------- */
  { id: "red", label: "Ferramentas Vermelhas", w: 36, h: 36, left: 68, right: 18, items: [
    ["Straight Pin",   135, 468], ["Threefold Pin",  228, 468], ["Sting Shard",    319, 468],
    ["Tacks",          135, 517], ["Longpin",        228, 517], ["Curveclaw",      319, 517],
    ["Throwing Ring",  135, 567], ["Pimpillo",       228, 567], ["Conchcutter",    319, 567],
    ["Silkshot",       135, 617], ["Delver's Drill", 228, 617], ["Cogwork Wheel",  319, 617],
    ["Cogfly",         135, 663], ["Rosary Cannon",  228, 663], ["Voltvessels",    319, 663],
    ["Flintslate",     135, 711], ["Flea Brew",      228, 711], ["Plasmium Phial", 319, 711]
  ]},

  /* ---------- Ferramentas azuis (21) ---------- */
  { id: "blue", label: "Ferramentas Azuis", w: 36, h: 36, left: 66, right: 18, items: [
    ["Druid's Eye",      420, 471], ["Magma Bell",       507, 471], ["Warding Bell",   602, 471],
    ["Pollip Pouch",     420, 520], ["Fractured Mask",   507, 520], ["Multibinder",    602, 520],
    ["Weavelight",       420, 570], ["Sawtooth Circlet", 507, 570], ["Injector Band",  602, 570],
    ["Spool Extender",   420, 617], ["Reserve Bind",     507, 617], ["Claw Mirror",    602, 617],
    ["Memory Crystal",   420, 662], ["Snitch Pick",      507, 662], ["Volt Filament",  602, 662],
    ["Quick Sling",      420, 711], ["Wreath of Purity", 507, 711], ["Longclaw",       602, 711],
    ["Wispfire Lantern", 420, 748], ["Egg of Flealia",   507, 748], ["Pin Badge",      602, 748]
  ]},

  /* ---------- Ferramentas amarelas (12) ---------- */
  { id: "yellow", label: "Ferramentas Amarelas", w: 36, h: 36, left: 68, right: 18, items: [
    ["Compass",         135, 815], ["Shard Pendant",     228, 815], ["Magnetite Brooch",   319, 815],
    ["Weighted Belt",   135, 862], ["Barbed Bracelet",   228, 862], ["Dead Bug's Purse",   319, 862],
    ["Magnetite Dice",  135, 910], ["Scuttlebrace",      228, 910], ["Thief's Mark",       319, 910],
    ["Spider Strings",  135, 957], ["Ascendant's Grip",  228, 957], ["Silkspeed Anklets",  319, 957]
  ]},

  /* ---------- Silk Skills (6) ---------- */
  { id: "skill", label: "Silk Skills", w: 36, h: 36, left: 68, right: 18, items: [
    ["Silkspear",  420, 860], ["Thread Storm", 512, 860], ["Cross Stitch", 602, 860],
    ["Sharpdart",  420, 908], ["Rune Rage",    512, 908], ["Pale Nails",   602, 908]
  ]},

  /* ---------- Silk Hearts (3) ---------- */
  { id: "heart", label: "Silk Hearts", w: 36, h: 36, left: 68, right: 18, items: [
    ["Silk Heart 1/3", 420, 958],
    ["Silk Heart 2/3", 512, 958],
    ["Silk Heart 3/3", 602, 958]
  ]}
];