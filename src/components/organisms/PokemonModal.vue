<template>
  <div class="modal-overlay" v-if="pokemon" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-close">
        <button class="close-btn" @click="$emit('close')">×</button>
      </div>
      
      <div class="modal-header">
        <img :src="pokemon.image" :alt="pokemon.name" class="poke-image">
        <h2>#{{ pokemon.id }} - {{ pokemon.name }}</h2>
        <div class="types">
           <PokemonTypeBadge v-for="t in pokemon.types" :key="t" :type="t" />
        </div>
      </div>

      <div class="modal-body">
        
        <div class="physical-data">
            <h4>Dados Físicos</h4>
            <p><strong>Altura:</strong> {{ pokemon.height }} m</p>
            <p><strong>Peso:</strong> {{ pokemon.weight }} kg</p>
        </div>
        
        <div class="stat-container">
            <h4>Estatísticas Base</h4>
            <div class="stat-bar-group" v-for="stat in pokemon.stats" :key="stat.name">
                <span class="stat-name">{{ stat.name }}:</span>
                <div class="stat-bar-bg">
                    <div 
                        class="stat-bar-fill" 
                        :style="{ width: (stat.value / 255) * 100 + '%' }"
                    >
                        <span class="stat-value">{{ stat.value }}</span>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
  import PokemonTypeBadge from '../atoms/PokemonTypeBadge.vue';

  defineProps({
    pokemon: Object
  });
</script>

<style scoped>
  /* Estilos do Overlay e do Modal (Mantidos, mas refinados) */
  .modal-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.7);
    display: flex; justify-content: center; align-items: center;
    z-index: 1000;
  }
  .modal-content {
    background: #242424; 
    color: #fff;
    padding: 20px;
    border-radius: 15px;
    width: 95%; max-width: 650px; /* Aumentamos um pouco para caber as barras */
    position: relative;
    text-align: center;
    max-height: 90vh; /* Define uma altura máxima de 90% da altura da tela */
    margin: 10px;
    overflow-y: auto; /* Habilita a rolagem vertical quando o conteúdo excede o max-height */
 }
  .modal-close {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 10px;
  }
  .close-btn { 
    background-color: #f41b1b;
    color: white;
    border: none;
   }

  /* NOVO: Estilos do Cabeçalho */
  .modal-header {
      background-color: #f0f0f0; /* Fundo leve para destaque */
      padding: 10px 0 20px 0;
      margin-bottom: 20px;
      border-radius: 10px;
  }
  .modal-header h2 {
      color: #242424;
  }
  .poke-image {
      width: 150px; /* Reduz o tamanho da imagem */
      height: 150px;
      margin-bottom: 10px;
  }
  h2 { text-transform: capitalize; 
    font-size: 1.8rem; 
    margin: 0; 
  }
  .types { margin-top: 10px; }


  /* NOVO: Estilos do Corpo com Flexbox para as colunas */
  .modal-body { 
      display: flex;
      gap: 30px;
      text-align: left; 
  }
  h4 { 
      border-bottom: 2px solid #ccc;
      padding-bottom: 5px;
      margin-top: 0;
      color: #22ffda; /* Cor da Pokeball */
  }
  .physical-data {
      flex: 1; /* Ocupa 1 parte do espaço */
      padding: 10px;
  }
  .stat-container {
      flex: 2; /* Ocupa 2 partes do espaço (mais largo para as barras) */
      padding: 10px;
  }

  /* NOVO: Estilos das Barras de Estatísticas */
  .stat-bar-group {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
  }
  .stat-name {
      width: 100px; /* Largura fixa para os nomes */
      text-transform: capitalize;
      font-weight: bold;
      font-size: 0.9rem;
  }
  .stat-bar-bg {
      flex-grow: 1;
      height: 18px;
      background-color: #e0e0e0;
      border-radius: 9px;
      overflow: hidden; /* Garante que a barra interna não ultrapasse */
      margin-left: 10px;
  }
  .stat-bar-fill {
      height: 100%;
      background-color: #4CAF50; /* Verde de vida, ajuste as cores se quiser */
      display: flex;
      align-items: center;
      justify-content: flex-end; /* Coloca o valor na ponta da barra */
      transition: width 0.5s ease-in-out;
  }
  .stat-value {
      color: white;
      font-weight: bold;
      padding-right: 5px;
      font-size: 0.8rem;
      /* Adiciona um contraste se a barra for muito curta */
      min-width: 20px; 
  }

  /* Adiciona responsividade para telas menores */
  @media (max-width: 700px) {
      .modal-body {
          flex-direction: column; /* Empilha as colunas verticalmente no mobile */
          gap: 10px;
      }
      .stat-name {
          width: 80px; /* Reduz a largura do nome da stat */
      }
  }

</style>