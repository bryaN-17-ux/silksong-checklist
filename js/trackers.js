/* ============================================================
   COLETÁVEIS (painel ao lado da imagem, em abas)
   Cada coletável tem grupos, e cada grupo tem itens [número, "Local"].

   Para adicionar um coletável novo: copie um bloco inteiro
   { id: ..., title: ..., tab: ..., groups: [...] } e troque os dados.

   ⚠️ REGRAS PARA NÃO PERDER O PROGRESSO ⚠️
     O progresso é salvo por  id do coletável + NÚMERO do item  (ex.: "flea-7").
     ✅ PODE: trocar o texto do local, o título dos grupos, mover item de grupo.
     ✅ PODE: adicionar itens novos com número novo.
     ❌ NÃO PODE: trocar o "id" do coletável nem renumerar itens que já existem.

   Campos de cada coletável:
     id       : identificador curto e único (sem espaços). Nunca mude depois.
     title    : título do painel
     tab      : texto curto da aba
     guideId  : (opcional) id de um vídeo de js/guides.js, para mostrar o link do guia
     combine  : (opcional) marca sozinho um item da imagem a cada N itens coletados:
                  size        quantos itens formam 1 completo (ex.: 4 fragmentos = 1 máscara)
                  targetId    id do grupo da imagem em js/items.js ("mask" ou "spool")
                  targetCount quantos completos existem na imagem
                  label       texto exibido no painel
   ============================================================ */

const TRACKERS = [

  /* ---------- Pulgas (30) ---------- */
  {
    id: "flea",
    title: "Pulgas",
    tab: "Pulgas",
    guideId: "gP2SIMF0Wr4",
    groups: [
      { label: "Início", items: [
        [1,  "A Medula"],
        [2,  "Trilha de Skarr"],
        [3,  "Docas Profundas"],
        [4,  "Docas Profundas"],
        [5,  "Campos Longínquos"]
      ]},

      { label: "Local Caravana 2", items: [
        [6,  "Lago dos Corbos"],
        [7,  "Pântano Cinzento"],
        [8,  "Kratt"],
        [9,  "Campos Longínquos"],
        [10, "Docas Profundas"],
        [11, "Cascomadeira"],
        [12, "Câmpanula"],
        [13, "Covil dos Vermes"],
        [14, "Caminho dos Pecadores"]
      ]},

      { label: "Local Caravana 3", items: [
        [15, "Degraus Devastados"],
        [16, "Areias de Karak"],
        [17, "Salões Harmônicos"],
        [18, "Salões Harmônicos"],
        [19, "Memorium"],
        [20, "Claustroforjas"],
        [21, "Claustroforjas"],
        [22, "Câmaras Sussurrantes"],
        [23, "Cantoclave"],
        [24, "Órgão Exaustor"],
        [25, "Bilebrejo"]
      ]},

      { label: "Pulgatopia", items: [
        [26, "Vog"],
        [27, "Bilebrejo"],
        [28, "O Rochedo"],
        [29, "O Rochedo"],
        [30, "Monte Plumídio"]
      ]}
    ]
  },

  /* ---------- Fragmentos de máscara (20 = 5 máscaras) ---------- */
  {
    id: "maskshard",
    title: "Fragmentos de Máscara",
    tab: "Máscaras",
    guideId: "hqyPweW0rmM",
    combine: { size: 4, targetId: "mask", targetCount: 5, label: "Máscaras completas" },
    groups: [
      { label: "Ato 1", items: [
        [1,  "Vale dos Ossos"],
        [2,  "A Medula"],
        [3,  "Campos Longínquos"],
        [4,  "Cascomadeira"],
        [5,  "Ninho de Tecelã Atla"],
        [6,  "Docas Profundas"]
      ]},

      { label: "Ato 2", items: [
        [7,  "Salões Harmônicos"],
        [8,  "Campos Longínquos"],
        [9,  "Campos Longínquos"],
        [10, "Degraus Devastados"],
        [11, "Bosque dos Lumes"],
        [12, "Mecanismo Vital"],
        [13, "Câmaras Sussurrantes"],
        [14, "O Rochedo"],
        [15, "Monte Plumídio"],
        [16, "Bilebrejo"]
      ]},

      { label: "Ato 3", items: [
        [17, "Missão"],
        [18, "Gurr"],
        [19, "Corrida"],
        [20, "Monte Plumídio"]
      ]}
    ]
  },

  /* ---------- Fragmentos de carretel (18 = 9 carretéis) ---------- */
  {
    id: "spoolfrag",
    title: "Fragmentos de Carretel de Seda",
    tab: "Carretéis",
    guideId: "l4zQaGvYuK4",
    combine: { size: 2, targetId: "spool", targetCount: 9, label: "Carretéis completos" },
    groups: [
      { label: "Ato 1", items: [
        [1,  "A Medula"],
        [2,  "Docas Profundas"],
        [3,  "Câmpanula"],
        [4,  "Pântano Cinzento"],
        [5,  "Ninho de Tecelã Atla"]
      ]},

      { label: "Ato 2", items: [
        [6,  "O Rochedo"],
        [7,  "Degraus Devastados"],
        [8,  "O Grande Portão"],
        [9,  "O Grande Portão"],
        [10, "Ala Branca"],
        [11, "Ala Branca"],
        [12, "Claustroforjas"],
        [13, "Claustroforjas"],
        [14, "Claustroforjas"],
        [15, "Cantoclave"],
        [16, "Memorium"],
        [17, "Salões Supremos"],
        [18, "Docas Profundas"]
      ]}
    ]
  },

  /* ---------- Medalhões Memoriais (20) ---------- */
  {
    id: "medallion",
    title: "Medalhões Memoriais",
    tab: "Medalhões",
    guideId: "0zs8kgcxsMw",
    groups: [
      { label: "", items: [
        [1,  "A Medula"],
        [2,  "Vale dos Ossos"],
        [3,  "Trilha de Skarr"],
        [4,  "Campos Longínquos (na loja)"],
        [5,  "Pântano Cinzento"],
        [6,  "Pântano Cinzento"],
        [7,  "Câmpanula (na loja)"],
        [8,  "Covil dos Vermes"],
        [9,  "Degraus Devastados"],
        [10, "Areias de Karak"],
        [11, "Claustroforjas"],
        [12, "Memorium"],
        [13, "Câmaras Sussurrantes"],
        [14, "Claustroforjas (Ato 2)"],
        [15, "Bilebrejo"],
        [16, "Bilebrejo"],
        [17, "O Rochedo"],
        [18, "Docas Profundas"],
        [19, "Câmpanula (Ato 3)"],
        [20, "Campos Longínquos (Ato 3)"]
      ]}
    ]
  }
];