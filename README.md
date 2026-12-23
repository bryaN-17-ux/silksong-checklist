# Checklist 100% Interativo — Hollow Knight: Silksong

Versão interativa e de código aberto do checklist 100% de *Hollow Knight: Silksong*.
Clique em cada item para marcá-lo; passe o mouse (ou toque) para ver o nome.
O progresso é salvo automaticamente no navegador (`localStorage`) e pode ser
exportado/importado em JSON. Um painel em abas ao lado da imagem acompanha pulgas,
fragmentos de máscara, fragmentos de carretel e medalhões memoriais (e marca sozinho
a máscara ou o carretel inteiro quando os fragmentos se completam). Outro painel, no canto
da tela, reúne guias em vídeo de outros criadores.

**Objetivo do projeto:** demonstrar que é possível transformar uma imagem de checklist
em um site interativo. É um projeto de fã, educacional e sem fins lucrativos.

## Créditos

- **Imagem original do checklist:** canal **M4Ximizando** (YouTube).
  Vídeo de origem: https://youtu.be/yO20K0Y3RBQ
  Todos os direitos sobre a arte/organização da imagem pertencem ao(à) autor(a) original.
  Este repositório **não reivindica autoria** sobre ela.

- **Guias em vídeo (apenas links para o YouTube, sem cópia ou incorporação do conteúdo):**
  todos os vídeos pertencem aos seus respectivos criadores.
  - **Japeta**
    - Fragmentos de Máscaras: https://youtu.be/hqyPweW0rmM
    - Carretéis de Seda: https://youtu.be/l4zQaGvYuK4
    - Todas as Ferramentas: https://youtu.be/XA8JhVYsllQ
    - Metais Artesanais: https://youtu.be/cPQ3gxIyfk0
    - Bolsa de Ferramentas e Conjunto de Fabricação: https://youtu.be/5nVZhM__uU8
    - Todas as Pulgas: https://youtu.be/gP2SIMF0Wr4
  - **Kushilin**
    - As 6 Habilidades de Seda: https://youtu.be/v9Ww4D_7veo
    - Os 6 Brasões: https://youtu.be/190WYCjsf3M
  - **ClickBait GamePlay**
    - Os 3 Corações de Seda: https://youtu.be/sAefl4In_qI
    - Como chegar ao Ato 3: https://youtu.be/WQAfKOWAw5E
    - Todos os Medalhões Memoriais: https://youtu.be/0zs8kgcxsMw

- **Nomes dos itens:** conferidos na [Hollow Knight Wiki](https://hollowknight.wiki/w/Tool)
  e em guias da comunidade.
- **Hollow Knight: Silksong** e todos os seus personagens, itens e ícones
  são © **Team Cherry**. Este projeto **não é oficial** e não possui qualquer
  vínculo com a Team Cherry.
- **Código do site (HTML/CSS/JS):** escrito por mim, com auxílio do Claude (Anthropic).

## Aviso / remoção

A imagem é usada apenas como base visual, sem fins comerciais e com crédito explícito.
Os vídeos são exibidos somente como links para os canais originais.
Se algum autor(a) ou a Team Cherry preferir que o material seja removido,
abra uma *issue* ou entre em contato e ele será retirado prontamente.

## Estrutura do projeto

```
index.html          página principal
css/style.css       estilos
js/items.js         nomes e coordenadas de cada item da imagem (edite aqui para corrigir nomes)
js/storage.js       salvamento do progresso no navegador
js/tooltip.js       etiqueta com o nome do item
js/app.js           lógica da imagem (marcar, progresso, calibrar, exportar)
js/trackers.js      dados dos coletáveis do painel lateral (edite aqui)
js/trackers-ui.js   painel lateral em abas e marcação automática
js/guides.js        lista dos guias em vídeo (edite aqui para adicionar vídeos)
js/guides-ui.js     painel de guias em vídeo
checklist.png       imagem base
```

## Como usar

1. Mantenha a estrutura de pastas acima.
2. Abra o `index.html` no navegador, ou publique pelo **GitHub Pages**
   (Settings → Pages → branch `main`, pasta `/ (root)`).

## Corrigindo um nome ou posição

- **Nome errado:** abra `js/items.js` e troque o texto da linha do item.
- **Marcador fora do lugar:** clique em **Modo calibrar**, arraste o marcador até o
  lugar certo e use **Copiar coordenadas**. Cole as linhas geradas em `js/items.js`.

## Adicionando um guia em vídeo

Abra `js/guides.js`, copie uma linha `{ title, goal, id }` dentro do canal certo
(ou um bloco de canal novo) e preencha. O `id` é a parte do link depois de
`youtu.be/` e antes do `?`.

## Adicionando um coletável ao painel lateral

Abra `js/trackers.js`, copie um bloco existente e troque `id`, `title`, `tab` e os itens
`[número, "Local"]`. Não mude o `id` nem renumere itens depois de publicado,
para não perder o progresso de quem já usa o site.