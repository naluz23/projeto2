# Pokédex

Catálogo de Pokémon feito com HTML, CSS e JavaScript. Permite listar Pokémon, buscar por nome ou número e carregar mais resultados.

## API utilizada
- PokéAPI: https://pokeapi.co/
- Endpoint de listagem: `https://pokeapi.co/api/v2/pokemon?offset=0&limit=20`
- Endpoint de detalhes: `https://pokeapi.co/api/v2/pokemon/{nome-ou-id}`

## Como executar
1. Baixe ou clone este repositório.
2. Abra `index.html` no navegador. Se preferir, use a extensão Live Server do VS Code.

## Onde a API é chamada?
No arquivo `script.js`, nas funções `loadPokemon()` e `findOne()`. Elas usam `fetch()` para fazer requisições HTTP e `response.json()` para converter a resposta em dados JavaScript.

## Publicar no GitHub Pages
1. Crie um repositório chamado `pokedex`.
2. Envie os arquivos `index.html`, `style.css`, `script.js` e `README.md` para a raiz.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e `/ (root)`, depois salve.
5. Aguarde o endereço aparecer na mesma tela.
