<template>
  <div class="app-container">
    <header>
      <h1>Vue Pokedex</h1>
    </header>

    <LoadingSpinner v-if="loading" />

    <div v-else>
      <PokemonGrid 
        :pokemons="pokemons" 
        @select="selectPokemon"
      />
      
      <div class="pagination">
        <button @click="prevPage" :disabled="page === 1">Anterior</button>
        <span>Página {{ page }}</span>
        <button @click="nextPage">Próxima</button>
      </div>
    </div>

    <PokemonModal 
      v-if="selectedPokemon" 
      :pokemon="selectedPokemon" 
      @close="clearSelection"
    />
  </div>
</template>

<script setup>
  import { onMounted } from 'vue';
  // Importa o Controller
  import { usePokemonController } from './controllers/PokemonController';

  // Importa Componentes UI
  import PokemonGrid from './components/organisms/PokemonGrid.vue';
  import PokemonModal from './components/organisms/PokemonModal.vue';
  import LoadingSpinner from './components/atoms/LoadingSpinner.vue';

  // Instancia o Controller (Extrai dados e métodos)
  const { 
    pokemons, 
    loading, 
    selectedPokemon,
    loadPokemons, 
    nextPage, 
    prevPage, 
    selectPokemon, 
    clearSelection,
    page 
  } = usePokemonController();

  // Ciclo de Vida do Vue: Ao montar o componente, carrega os dados
  onMounted(() => {
    loadPokemons();
  });
</script>

<style>
/* Estilos globais simples */
  body { 
    font-family: 'Arial', sans-serif; 
    background-color: #242424; 
    margin: 0; 
  }
  .app-container { 
    max-width: 800px;
    margin: 0 auto;
    padding: 20px; 
  }
  header { 
    text-align: center; 
    color: #22ffda; 
    margin-bottom: 20px; 
  }
  .pagination { 
    display: flex; 
    justify-content: center;
    gap: 20px; 
    padding: 20px; 
    align-items: center;
  }

  .pagination span { 
    color: #ffffff; 
    font-weight: bold; 
  }
  button { 
    padding: 10px 20px;
    cursor: pointer; 
    background: #22ffda; 
    color: #242424; 
    border: none; 
    border-radius: 5px; 
  }
  button:disabled { 
    background: #ccc; 
    cursor: not-allowed; 
  }
</style>