# Pirogues da Inêz (nome provisório)

Site simples feito em **HTML, Tailwind CSS e JavaScript puro** para a venda de pirogues e massas artesanais feitos por **Inêz, André e Maísa**, atendendo **Pinhais e Curitiba (PR)**.

## Páginas
- `index.html` — Início (apresentação, destaques, como pedir e prévia da história)
- `cardapio.html` — Cardápio completo com filtros (`Todos`, `Pirogues`, `Massas`) e seletor de quantidade
- `sobre.html` — História da família (Inêz, André e Maísa)
- `contato.html` — Contatos de WhatsApp, área de atendimento, pagamento e formulário rápido

## Como abrir localmente
Basta abrir o arquivo `index.html` no navegador. Não precisa instalar nenhuma ferramenta ou build.

## Como editar nome, WhatsApp, sabores e preços
Quase tudo fica concentrado em um único arquivo:
- [`assets/js/config.js`](assets/js/config.js)

Nele você pode:
1. Trocar `brandName` quando escolherem um nome definitivo.
2. Substituir os números de telefone (`phoneWhatsApp` e `phoneDisplay`) em `whatsapp.primary` e `whatsapp.contacts`.
3. Alterar preços, descrições ou adicionar novos itens em `products`.

## Imagens
As imagens ficam em `assets/img/`. Para trocar por fotos reais, basta substituir os arquivos mantendo o mesmo nome (ou atualizar o caminho em `assets/js/config.js`).
