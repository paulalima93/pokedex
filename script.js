const POKEMON_LIMIT = 300;
        const API_URL = `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`;
        
        let allPokemonData = []; 
        
        const gridContainer = document.getElementById('pokemon-list');
        const searchInput = document.getElementById('search-input');
        
        const modalOverlay = document.getElementById('pokemon-modal');
        const closeModalBtn = document.getElementById('close-modal');
        const modalLoading = document.getElementById('modal-loading');
        const modalContentArea = document.getElementById('modal-content-area');
        
        const typeColors = {
            normal: 'var(--type-normal)', fire: 'var(--type-fire)', water: 'var(--type-water)',
            electric: 'var(--type-electric)', grass: 'var(--type-grass)', ice: 'var(--type-ice)',
            fighting: 'var(--type-fighting)', poison: 'var(--type-poison)', ground: 'var(--type-ground)',
            flying: 'var(--type-flying)', psychic: 'var(--type-psychic)', bug: 'var(--type-bug)',
            rock: 'var(--type-rock)', ghost: 'var(--type-ghost)', dragon: 'var(--type-dragon)',
            dark: 'var(--type-dark)', steel: 'var(--type-steel)', fairy: 'var(--type-fairy)'
        };

        const statNames = {
            'hp': 'HP', 'attack': 'ATK', 'defense': 'DEF', 
            'special-attack': 'SATK', 'special-defense': 'SDEF', 'speed': 'SPD'
        };

        async function initPokedex() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                
                allPokemonData = data.results.map((pokemon, index) => {
                    const id = index + 1;
                    return {
                        id: id,
                        name: pokemon.name,
                        url: pokemon.url,
                        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
                    };
                });

                renderGrid(allPokemonData);
            } catch (error) {
                gridContainer.innerHTML = `<div class="loading">Erro ao carregar a Pokédex. Tente novamente.</div>`;
                console.error("Erro na API:", error);
            }
        }

        function renderGrid(pokemonArray) {
            gridContainer.innerHTML = ''; 

            if (pokemonArray.length === 0) {
                gridContainer.innerHTML = `<div class="loading">Nenhum Pokémon encontrado.</div>`;
                return;
            }

            const fragment = document.createDocumentFragment();

            pokemonArray.forEach(pokemon => {
                const card = document.createElement('div');
                card.className = 'pokemon-card';
                card.onclick = () => openPokemonDetails(pokemon.id);

                const paddedId = pokemon.id.toString().padStart(3, '0');

                card.innerHTML = `
                    <div class="bg-circle"></div>
                    <span class="id-badge">#${paddedId}</span>
                    <img src="${pokemon.image}" alt="${pokemon.name}" loading="lazy">
                    <h3>${pokemon.name}</h3>
                `;
                fragment.appendChild(card);
            });

            gridContainer.appendChild(fragment);
        }

        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            const filteredPokemon = allPokemonData.filter(p => p.name.includes(searchTerm));
            renderGrid(filteredPokemon);
        });

        async function openPokemonDetails(id) {
            modalOverlay.classList.add('active');
            modalLoading.style.display = 'flex';
            document.body.style.overflow = 'hidden';

            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
                const data = await response.json();
                populateModal(data);
                
                modalContentArea.scrollTo(0, 0); 
            } catch (error) {
                console.error("Erro ao buscar detalhes:", error);
                alert("Erro ao buscar as informações do Pokémon.");
                closeModal();
            } finally {
                modalLoading.style.display = 'none';
            }
        }

        function populateModal(data) {
            const paddedId = data.id.toString().padStart(3, '0');
            
            document.getElementById('modal-name').textContent = data.name;
            document.getElementById('modal-id').textContent = `#${paddedId}`;
            
            const img = document.getElementById('modal-image');
            img.style.opacity = '0';
            img.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
            img.onload = () => { img.style.opacity = '1'; };

            document.getElementById('modal-weight').textContent = `${(data.weight / 10).toFixed(1)} kg`;
            document.getElementById('modal-height').textContent = `${(data.height / 10).toFixed(1)} m`;

            const mainType = data.types[0].type.name;
            const mainColor = typeColors[mainType] || '#777';
            document.getElementById('modal-header').style.backgroundColor = mainColor;

            const typesContainer = document.getElementById('modal-types');
            typesContainer.innerHTML = '';
            data.types.forEach(t => {
                const badge = document.createElement('span');
                badge.className = 'type-badge';
                badge.textContent = t.type.name;
                badge.style.backgroundColor = typeColors[t.type.name];
                typesContainer.appendChild(badge);
            });

            const statsContainer = document.getElementById('modal-stats');
            statsContainer.innerHTML = '';
            data.stats.forEach(s => {
                const statNameRaw = s.stat.name;
                const shortName = statNames[statNameRaw] || statNameRaw;
                const maxStat = 255;
                const percentage = (s.base_stat / maxStat) * 100;

                let barColor = mainColor;
                if(s.base_stat < 50) barColor = '#ff4d4d';
                else if (s.base_stat >= 100) barColor = '#4caf50';

                const row = document.createElement('div');
                row.className = 'stat-row';
                row.innerHTML = `
                    <div class="stat-name">${shortName}</div>
                    <div class="stat-value">${s.base_stat.toString().padStart(3, '0')}</div>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: 0%; background-color: ${barColor}"></div>
                    </div>
                `;
                statsContainer.appendChild(row);

                setTimeout(() => {
                    row.querySelector('.stat-bar-fill').style.width = `${percentage}%`;
                }, 50);
            });
        }

        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; 
            
            setTimeout(() => {
                document.getElementById('modal-image').src = '';
            }, 300);
        }

        closeModalBtn.addEventListener('click', closeModal);
        
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        window.onload = initPokedex;