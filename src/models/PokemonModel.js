// Classe que representa a estrutura de dados de um Pokémon
export class PokemonModel {
    constructor(data) {
        // Mapeamos apenas o que interessa da API gigante
        this.id = data.id;
        this.name = data.name;
        // Pega a imagem oficial (artwork) ou uma fallback
        this.image = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        // Mapeia os tipos (ex: grass, poison) para um array simples de strings
        this.types = data.types.map(typeInfo => typeInfo.type.name);
        
        // Dados extras para o detalhe
        this.height = data.height / 10; // Convertendo decímetros para metros
        this.weight = data.weight / 10; // Convertendo hectogramas para kg
        this.stats = data.stats.map(s => ({
            name: s.stat.name,
            value: s.base_stat
        }));
    }
}