const API = "https://pokeapi.co/api/v2/pokemon";
const grid = document.querySelector("#pokemonGrid");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");
let offset = 0;
const LIMIT = 20;

async function loadPokemon(url = `${API}?offset=${offset}&limit=${LIMIT}`) {
  statusText.textContent = "Buscando Pokémon...";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Não foi possível acessar a PokéAPI.");
    const data = await response.json();
    const details = await Promise.all(data.results.map(async item => {
      const res = await fetch(item.url);
      if (!res.ok) throw new Error("Erro ao carregar um Pokémon.");
      return res.json();
    }));
    renderPokemon(details);
    statusText.textContent = `${details.length} Pokémon carregados.`;
    if (url.includes("offset=")) offset += LIMIT;
  } catch (error) {
    statusText.textContent = `${error.message} Verifique sua conexão e tente novamente.`;
  }
}

function renderPokemon(items) {
  grid.innerHTML = items.map(p => {
    const image = p.sprites.other["official-artwork"].front_default || p.sprites.front_default;
    const types = p.types.map(t => `<span class="type">${t.type.name}</span>`).join("");
    return `<article class="card">
      <img src="${image || ""}" alt="Imagem de ${p.name}" loading="lazy">
      <div class="number">Nº ${String(p.id).padStart(3, "0")}</div>
      <h2>${p.name}</h2>
      <div class="types">${types}</div>
    </article>`;
  }).join("");
}

async function searchPokemon() {
  const term = searchInput.value.trim().toLowerCase();
  if (!term) { grid.innerHTML = ""; offset = 0; return loadPokemon(); }
  if (!/^[a-z0-9-]+$/.test(term)) {
    statusText.textContent = "Digite um nome ou número válido.";
    return;
  }
  await loadPokemon(`${API}/${term}`);
  // A busca por um único Pokémon retorna um objeto, tratado abaixo.
}

async function findOne() {
  const term = searchInput.value.trim().toLowerCase();
  if (!term) return;
  statusText.textContent = "Procurando...";
  try {
    const response = await fetch(`${API}/${term}`);
    if (!response.ok) throw new Error("Pokémon não encontrado.");
    const pokemon = await response.json();
    renderPokemon([pokemon]);
    statusText.textContent = "1 Pokémon encontrado.";
  } catch (error) {
    grid.innerHTML = "";
    statusText.textContent = error.message;
  }
}

document.querySelector("#searchButton").addEventListener("click", findOne);
searchInput.addEventListener("keydown", e => { if (e.key === "Enter") findOne(); });
document.querySelector("#loadButton").addEventListener("click", () => loadPokemon());
loadPokemon();
