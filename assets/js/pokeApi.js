
const pokeApi = {};

function convertPokeApiDetailToPokemon(pokeDetail) {
    const pokemon = new Pokemon();
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;
    
    const types = pokeDetail.types.map((typeSlot) => typeSlot.type.name);
    const [firstType] = types;

    pokemon.types = types;
    pokemon.typeMain = firstType;
    pokemon.imgSrc = pokeDetail.sprites.other.dream_world.front_default;

    return pokemon;
}

pokeApi.getPokemonDetail = (pokemon) => {
    // * Inicialmente retorna uma Promise da URL do parâmetro, e em seguida retorna apenas o json daquele parâmetro [5]
    return fetch(pokemon.url)
        .then( (response) => response.json())
        .then(convertPokeApiDetailToPokemon);
}

pokeApi.getPokemons = (offset = 0, limit = 20) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;

    // * O fetch retorna uma 'Promise', que é um objeto [1]
    return fetch(url)
        
    // BLOCO: try () -> ocorre após a requisição for "capturada"
        // * Transforma a promise retornada em um objeto json e retorna [2]
        .then((response) => response.json())
        
    // Pode haver diversos 'then', onde a partir do segundo 'then', ele usa o retorno do último como parâmetro
        // * Retorna apenas o 'results' do json (aba com as URLs dos pokemons) [3]
        .then((jsonBody) => jsonBody.results)

        // * Retorna uma lista de promises sobre os detalhes dos pokemons [4]
        .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))

    // Promise.all() -> Cria um 'promise' que só é resolvido quando TODOS os promises da lista 'detailRequests' forem concluídos
        // * Retorna uma lista dos detalhes dos pokemons, com base nos JSONs retornados anteriromente [6]
        .then( (detailRequests) => {
            return Promise.all(detailRequests)
        } )
}
