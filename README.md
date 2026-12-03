# PHEN Studio — Site institucional

HTML5, CSS3 e JavaScript puro. Sem frameworks e sem etapa de build.

## Como usar
1. Mantenha a estrutura de pastas exatamente como está.
2. Abra `index.html` no navegador, ou publique a pasta inteira em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages).

## Arquivos
- `index.html` — conteúdo e SEO (title, description, Open Graph).
- `css/style.css` — estilos mobile-first e paleta (variáveis em `:root`).
- `js/script.js` — menu mobile, header ao rolar, ano automático, contatos.
- `assets/logos/` — símbolo e logotipo em SVG e PNG, versões branca e preta.
- `assets/icons/` — favicon (SVG, PNG 32 px) e apple-touch-icon.
- `assets/images/` — reservada para imagens WebP dos projetos.

## Contatos (placeholders)
Em `js/script.js`, preencha `CONTACTS` (WhatsApp, Instagram, e-mail). Enquanto vazio, os botões mostram um aviso.

## Recurso externo
- Google Fonts (Montserrat), carregada em `index.html`. Para uso 100% offline, baixe a fonte e use `@font-face` no CSS.

## Logotipo
O símbolo P foi vetorizado manualmente a partir da imagem de referência. As palavras PHEN e STUDIO nos arquivos `phen-logo-*.svg` são texto em Montserrat; converta para curvas no Figma ou Illustrator para uso final. Substitua os SVGs se tiver o vetor original.

## Projeto Vértice Barbearia (captura de tela)
O card em destaque na seção Projetos mostra uma área reservada até existir a captura de tela. Para exibi-la, salve a imagem como `assets/images/vertice-barbearia.webp` (proporção 16:10, por exemplo 1600x1000). Ela aparece automaticamente, sem editar o HTML.
