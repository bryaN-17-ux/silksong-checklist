# Checklist 100% Interativo — Hollow Knight: Silksong

Versão interativa e de código aberto do checklist 100% de *Hollow Knight: Silksong*.
Clique em cada item para marcá-lo; passe o mouse (ou toque) para ver o nome.
O progresso é salvo automaticamente no navegador (`localStorage`) e pode ser
exportado/importado em JSON.

**Objetivo do projeto:** demonstrar que é possível transformar uma imagem de checklist
em um site interativo. É um projeto de fã, educacional e sem fins lucrativos.

## Créditos

- **Imagem original do checklist:** canal **M4Ximizando** (YouTube).
  Vídeo de origem: https://youtu.be/yO20K0Y3RBQ
  Todos os direitos sobre a arte/organização da imagem pertencem ao(à) autor(a) original.
  Este repositório **não reivindica autoria** sobre ela.
- **Nomes dos itens:** conferidos na [Hollow Knight Wiki](https://hollowknight.wiki/w/Tool)
  e em guias da comunidade.
- **Hollow Knight: Silksong** e todos os seus personagens, itens e ícones
  são © **Team Cherry**. Este projeto **não é oficial** e não possui qualquer
  vínculo com a Team Cherry.
- **Código do site (HTML/CSS/JS):** escrito por mim, com auxílio do Claude (Anthropic).

## Aviso / remoção

A imagem é usada apenas como base visual, sem fins comerciais e com crédito explícito.
Se o(a) autor(a) da imagem ou a Team Cherry preferir que ela seja removida,
abra uma *issue* ou entre em contato e o material será retirado prontamente.

## Estrutura do projeto

```
index.html        página principal
css/style.css     estilos
js/items.js       nomes e coordenadas de cada item (edite aqui para corrigir nomes)
js/tooltip.js     etiqueta com o nome do item
js/app.js         lógica (marcar, progresso, calibrar, exportar)
checklist.png     imagem base
```

## Como usar

1. Mantenha a estrutura de pastas acima.
2. Abra o `index.html` no navegador, ou publique pelo **GitHub Pages**
   (Settings → Pages → branch `main`, pasta `/ (root)`).

## Corrigindo um nome ou posição

- **Nome errado:** abra `js/items.js` e troque o texto da linha do item.
- **Marcador fora do lugar:** clique em **Modo calibrar**, arraste o marcador até o
  lugar certo e use **Copiar coordenadas**. Cole as linhas geradas em `js/items.js`.