# Árvore do Crescimento

Jogo devocional simples, em forma de app web instalável: a participante escolhe uma semente,
cumpre três pequenas missões (uma por dia) e vê a árvore crescer.

## Privacidade

- Nome, missões e reflexões ficam **somente no aparelho** de cada participante (armazenamento local do navegador).
- O app não envia dados para nenhum servidor, não usa rastreamento e não carrega nada de fora (fontes incluídas).
- O site pede aos buscadores para não ser indexado (`robots.txt` e `noindex`).

## Como instalar no celular

- **Android (Chrome):** abra o link e toque em "Instalar app" (ou menu ⋮ → "Instalar app").
- **iPhone (Safari):** abra o link, toque em Compartilhar → "Adicionar à Tela de Início".

## Estrutura

- Raiz: o app instalável (`index.html`, `manifest.webmanifest`, `sw.js`, ícones e fontes).
- `versao-claude/`: a versão que roda como artefato no Claude, com a árvore coletiva da célula.
