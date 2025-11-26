// URL base para não repetir código
const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export default {
    // Busca a lista de pokemons
    async getPokemonList(limit = 20, offset = 0) {
        try {
            // O fetch já existe no navegador, não precisa importar nada!
            const response = await fetch(`${BASE_URL}?limit=${limit}&offset=${offset}`);
            
            // Verificamos se deu tudo certo (status 200-299)
            if (!response.ok) {
                throw new Error('Erro na requisição da API');
            }

            // O fetch não converte pra JSON sozinho, temos que pedir
            return await response.json(); 
        } catch (error) {
            console.error("Erro ao buscar lista:", error);
            throw error;
        }
    },

    // Busca os detalhes usando a URL específica que a lista fornece
    async getPokemonDetail(url) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('Erro ao buscar detalhes');
            }

            return await response.json();
        } catch (error) {
            console.error("Erro nos detalhes:", error);
            throw error;
        }
    }
};