import { ref, computed } from 'vue';
import PokemonService from '../services/PokemonService';
import { PokemonModel } from '../models/PokemonModel';

export function usePokemonController() {
    // --- ESTADO (Variáveis reativas) ---
    const pokemons = ref([]);      
    const loading = ref(false);    
    const offset = ref(0);         
    const limit = 20;              
    const selectedPokemon = ref(null); 

    // --- AÇÕES (Funções) ---

    const loadPokemons = async () => {
        loading.value = true;
        pokemons.value = []; 

        try {
            // 1. Chama o Service usando fetch (retorna a lista simples)
            const data = await PokemonService.getPokemonList(limit, offset.value);
            
            // 2. Para cada pokemon da lista, buscamos os detalhes
            const detailsPromises = data.results.map(async (p) => {
                // Aqui chamamos o fetch individualmente para cada URL
                const detailData = await PokemonService.getPokemonDetail(p.url);
                // Criamos o nosso objeto Model organizado
                return new PokemonModel(detailData); 
            });

            // 3. Espera todas as requisições terminarem
            pokemons.value = await Promise.all(detailsPromises);

        } catch (error) {
            alert('Erro ao carregar. Veja o console.');
        } finally {
            loading.value = false;
        }
    };

    const nextPage = () => {
        offset.value += limit;
        loadPokemons();
    };

    const prevPage = () => {
        if (offset.value >= limit) {
            offset.value -= limit;
            loadPokemons();
        }
    };

    const selectPokemon = (pokemon) => {
        selectedPokemon.value = pokemon;
    };

    const clearSelection = () => {
        selectedPokemon.value = null;
    };

    // Retorna tudo que a tela (View) precisa usar
    return {
        pokemons,
        loading,
        selectedPokemon,
        loadPokemons,
        nextPage,
        prevPage,
        selectPokemon,
        clearSelection,
        page: computed(() => (offset.value / limit) + 1)
    };
}