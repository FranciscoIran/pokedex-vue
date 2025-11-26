<template>
  <span :class="['type-badge', `type-${type}`]">
    {{ type }}
  </span>
</template>

<script setup>
  defineProps({
    type: String
  });
</script>

<style scoped>
  .type-badge {
    padding: 4px 12px;
    border-radius: 12px;
    color: white;
    font-size: 0.8rem;
    text-transform: capitalize;
    margin-right: 4px;
    background-color: #777; /* Cor padrão */
  }
  /* Exemplo de cores para tipos específicos */
  .type-grass { background-color: #78c850; }
  .type-fire { background-color: #f08030; }
  .type-water { background-color: #6890f0; }
  .type-electric { background-color: #f8d030; }
  .type-normal { background-color: #A8A878; }
  .type-fighting { background-color: #C03028; }
  .type-poison { background-color: #A040A0; }
  .type-ground { background-color: #E0C068; }
  .type-flying { background-color: #A890F0; }
  .type-psychic { background-color: #F85888; }
  .type-bug { background-color: #A8B820; }
  .type-rock { background-color: #B8A038; }
  .type-ghost { background-color: #705898; }
  .type-dragon { background-color: #7038F8; }
  .type-steel { background-color: #B8B8D0; }
  .type-fairy { background-color: #EE99AC; }
  .type-dark { background-color: #705848; }
  .type-ice { background-color: #98D8D8; }
  .type-electric { background-color: #F8D030; } 
  .type-fire { background-color: #F08030; }
  .type-water { background-color: #6890F0; }
  .type-grass { background-color: #78C850; }

  /* Para os tipos lendários ou especiais */
  .type-shadow { background-color: #604E82; }
  .type-unknown { background-color: #68A090; }
</style>