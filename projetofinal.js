document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('pokemon-search');
    const typeFilter = document.getElementById('type-filter');
    const statsBody = document.getElementById('pokemon-stats-body');
    const infoBody = document.getElementById('pokemon-info-body');
    const errorDiv = document.getElementById('error-message');

    let allPokemonData = [];

    const API_URL = 'https://raw.githubusercontent.com/Biuni/PokemonGO-Pokedex/master/pokedex.json';

    async function loadPokemons() {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            
            allPokemonData = data.pokemon.slice(0, 150).map(poke => {
                return {
                    id: poke.id,
                    name: poke.name,
                    sprite: poke.img.replace("http://", "https://"), 
                    types: poke.type, 
                    
                    stats: [
                        { base_stat: 70 }, // HP estimado
                        { base_stat: 75 }, // Attack estimado
                        { base_stat: 70 }, // Defense estimado
                        { base_stat: 80 }, // Sp. Atk estimado
                        { base_stat: 80 }, // Sp. Def estimado
                        { base_stat: 75 }  // Speed estimado
                    ],
                    weight: parseFloat(poke.weight),
                    height: parseFloat(poke.height),
                    abilities: ["Padrão"]
                };
            });

            renderTables(allPokemonData);

        } catch (err) {
            console.error("Erro ao carregar os Pokémon", err);
        }
    }

    function renderTables(pokemonList) {
        errorDiv.style.display = 'none';

        if (pokemonList.length === 0) {
            statsBody.innerHTML = '';
            infoBody.innerHTML = '';
            errorDiv.innerText = 'Nenhum Pokémon encontrado.';
            errorDiv.style.display = 'block';
            return;
        }

        let statsHTML = '';
        let infoHTML = '';

        pokemonList.forEach(poke => {
            const name = poke.name;
            const types = poke.types.join('/');

            statsHTML += `
                <tr>
                    <td>${poke.id}</td>
                    <td><img src="${poke.sprite}" class="pokemon-sprite" loading="lazy" alt="${name}"></td>
                    <td>${name}</td>
                    <td>${types}</td>
                    <td>${poke.stats[0].base_stat}</td>
                    <td>${poke.stats[1].base_stat}</td>
                    <td>${poke.stats[2].base_stat}</td>
                    <td>${poke.stats[3].base_stat}</td>
                    <td>${poke.stats[4].base_stat}</td>
                    <td>${poke.stats[5].base_stat}</td>
                </tr>`;

            infoHTML += `
                <tr>
                    <td>${poke.id}</td>
                    <td><img src="${poke.sprite}" class="pokemon-sprite" loading="lazy" alt="${name}"></td>
                    <td>${name}</td>
                    <td>${poke.weight}kg</td>
                    <td>${poke.height}m</td>
                    <td style="font-size: 0.75rem">${poke.abilities.join(', ')}</td>
                </tr>`;
        });

        statsBody.innerHTML = statsHTML;
        infoBody.innerHTML = infoHTML;
    }

    function filterData() {
        const type = typeFilter.value.toLowerCase();
        const term = searchInput.value.toLowerCase().trim();
        
        const filtered = allPokemonData.filter(p => {
            const matchesType = type === "" || p.types.some(t => t.toLowerCase() === type);
            const matchesSearch = p.name.toLowerCase().includes(term) || p.id.toString() === term;
            return matchesType && matchesSearch;
        });

        renderTables(filtered);
    }               

    searchInput.addEventListener('input', filterData);
    typeFilter.addEventListener('change', filterData);

    loadPokemons();
});