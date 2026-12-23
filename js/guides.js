/* ============================================================
   GUIAS EM VÍDEO
   Vídeos de outros criadores, exibidos no painel "Guias em vídeo".

   Para adicionar um vídeo: copie uma linha { ... } dentro do canal certo.
     title : nome curto do guia
     goal  : o que o vídeo ensina (objetivo)
     id    : código do vídeo = parte do link depois de "youtu.be/" e antes do "?"
             ex.: https://youtu.be/hqyPweW0rmM?si=...  ->  id: "hqyPweW0rmM"

   Para um canal novo: copie um bloco { channel: "...", videos: [...] }.
   ============================================================ */

const GUIDES = [
  {
    channel: "Japeta",
    videos: [
      {
        title: "Fragmentos de Máscaras",
        goal: "Localização de todos os fragmentos de máscara (vida).",
        id: "hqyPweW0rmM"
      },
      {
        title: "Carretéis de Seda",
        goal: "Localização de todos os carretéis de seda.",
        id: "l4zQaGvYuK4"
      },
      {
        title: "Todas as Ferramentas",
        goal: "Localização de todas as ferramentas do jogo.",
        id: "XA8JhVYsllQ"
      },
      {
        title: "Metais Artesanais",
        goal: "Localização de todos os Metais Artesanais.",
        id: "cPQ3gxIyfk0"
      },
      {
        title: "Bolsa de Ferramentas e Conjunto de Fabricação",
        goal: "Localização de todos os upgrades da Bolsa de Ferramentas e do Conjunto de Fabricação.",
        id: "5nVZhM__uU8"
      },
      {
        title: "Todas as Pulgas",
        goal: "Localização de todas as pulgas.",
        id: "gP2SIMF0Wr4"
      }
    ]
  },
  {
    channel: "Kushilin",
    videos: [
      {
        title: "As 6 Habilidades de Seda",
        goal: "Como pegar as 6 habilidades de seda.",
        id: "v9Ww4D_7veo"
      },
      {
        title: "Os 6 Brasões",
        goal: "Como pegar os 6 brasões.",
        id: "190WYCjsf3M"
      }
    ]
  },
  {
    channel: "ClickBait GamePlay",
    videos: [
      {
        title: "Os 3 Corações de Seda",
        goal: "Como pegar os 3 corações de seda.",
        id: "sAefl4In_qI"
      },
      {
        title: "Como chegar ao Ato 3",
        goal: "Mostra como chegar ao Ato 3 do jogo.",
        id: "WQAfKOWAw5E"
      },
      {
        title: "Todos os Medalhões Memoriais",
        goal: "Como pegar todos os medalhões memoriais.",
        id: "0zs8kgcxsMw"
      }
    ]
  }
];