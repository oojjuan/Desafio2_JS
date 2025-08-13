const pokemonListHTML = document.getElementById("listaPokemon");
const loadMoreButton = document.getElementById('buttonLoadMore');
const maxPokemons = 50;
const limit = 15;
let offset = 0;


function loadPokemons(offset, limit) {   
    pokeApi.getPokemons(offset, limit)
        .then( (pokemonList = []) => {
            // * Converte a lista de detalhes dos pokemons em HTML [7]
            const newHTML = pokemonList.map((pokemon) => `
                <li class="pokemon ${pokemon.typeMain}">
                    <div class="infos">
                        <span class="number">#${pokemon.number}</span>
                        <span class="name">${pokemon.name}</span>
                    </div>
                    
                    <div class="details">
                        <ol class="types">
                            ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                        </ol>
                    </div>
                    <img class="pokemon-img" src="${pokemon.imgSrc}" alt="${pokemon.name}">
                </li>
            `
            ).join('')
            pokemonListHTML.innerHTML += newHTML;
        })
}


loadMoreButton.addEventListener('click', () => {
    offset += limit
    const qtndPokemonsProxPag = offset + limit
    
    if (qtndPokemonsProxPag >= maxPokemons) {
        const newLimit = maxPokemons - offset;
        loadPokemons(offset, newLimit);

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemons(offset, limit);
    }
})


loadPokemons(offset, limit);