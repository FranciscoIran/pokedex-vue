<template>
  <div class="pokemon-card" @click="$emit('click')">
    <div class="image-container">
        <img :src="pokemon.image" :alt="pokemon.name">
    </div>
    <div class="info">
        <h3>{{ pokemon.name }}</h3>
        <div class="types">
            <PokemonTypeBadge 
                v-for="type in pokemon.types" 
                :key="type" 
                :type="type" 
            />
        </div>
    </div>
  </div>
</template>

<script setup>
import PokemonTypeBadge from '../atoms/PokemonTypeBadge.vue';

// Recebe um objeto da classe PokemonModel
defineProps({
  pokemon: Object
});
</script>

<style scoped>
  .pokemon-card {
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 180, 180, 0.15); 
    border: 2px solid #22ffdaa5; /* Borda suave para dar definição */
    padding: 15px;
    text-align: center;
    cursor: pointer;
    transition: transform 0.2s;
  }
  
  .pokemon-card:hover { 
    transform: translateY(-5px); 
    box-shadow: 0 8px 25px rgba(2, 226, 226, 0.479);
  }
  .image-container img {
    width: 100px; 
    height: 100px; 
  }
  h3 { 
    text-transform: capitalize; 
    margin: 10px 0; 
  }
</style>