# HeadOffice OS: protótipo navegável

Protótipo navegável do HeadOffice OS redesenhado. Todos os dados são fictícios: pessoas, clientes, números e conversas foram inventados para a demonstração. Nenhuma tela fala com o OS de verdade.

## Como abrir no computador

É um site estático, sem instalação nem build. Na pasta do repositório:

```
python3 -m http.server 8080
```

Depois abra http://localhost:8080 no navegador. Abrir o `index.html` direto também funciona, mas o app instalável só aparece servido por http ou https.

## Como sai uma versão

1. As mudanças são feitas e conferidas (prints de cada tela em computador e celular, escuro e claro, com e sem vidro).
2. Cada versão conferida entra aqui como um commit com o número dela, por exemplo `3.24.1`.
3. Quem hospeda o site a partir deste repositório publica a versão nova sozinho. Quem instalou o app vê um aviso para atualizar.

## Pastas

- `index.html`: a página.
- `css/` e `js/`: estilos e telas (`js/pages/` tem uma por área).
- `img/`, `fonts/` e `media/`: imagens, a fonte Inter e o vídeo de boas-vindas.
- `manifest.webmanifest` e `sw.js`: o app instalável.
