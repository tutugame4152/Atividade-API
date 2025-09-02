import ColeçaoPokemon from '../dados/dados.js';

export const buscarPokes = () => {
    return ColeçaoPokemon;
}

export const buscarPokemonsPorNome = (nomepoke) => {
    return colecaoUf.filter(u => u.nome.toLowerCase().includes(nomepoke.toLowerCase()))};

export const buscarPokePorId = (id) => {
    const idPoke = parseInt(id);
    return colecaoUf.find(u => u.id === idPoke);
};