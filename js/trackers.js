/* ============================================================
   COLETÁVEIS (painel ao lado da imagem)
   Cada coletável tem grupos, e cada grupo tem itens [número, "Local"].

   Para adicionar um coletável novo (ex.: fragmentos de máscara):
     copie um bloco inteiro { id: ..., title: ..., groups: [...] }
     e troque id, título e itens.

   ⚠️ REGRAS PARA NÃO PERDER O PROGRESSO ⚠️
     O progresso é salvo por  id do coletável + NÚMERO do item  (ex.: "flea-7").
     ✅ PODE: trocar o texto do local, o título dos grupos, mover item de grupo.
     ✅ PODE: adicionar itens novos com número novo.
     ❌ NÃO PODE: trocar o "id" do coletável nem renumerar itens que já existem.

   Campos de cada coletável:
     id       : identificador curto e único (sem espaços). Nunca mude depois.
     title    : título do painel
     guideId  : (opcional) id de um vídeo de js/guides.js, para mostrar o link do guia
   ============================================================ */

const TRACKERS = [
  {
    id: "flea",
    title: "Pulgas",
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
  }
];