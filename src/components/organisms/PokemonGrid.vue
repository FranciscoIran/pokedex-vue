<template>
  <div class="grid-container">
    <PokemonCard 
        v-for="poke in pokemons" 
        :key="poke.id" 
        :pokemon="poke"
        @click="$emit('select', poke)"
    />
  </div>
</template>

<script setup>
  import PokemonCard from '../molecules/PokemonCard.vue';

  defineProps({
    pokemons: Array
  });
</script>

<style scoped>
  .grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 20px;
    padding: 20px;
  }
</style>