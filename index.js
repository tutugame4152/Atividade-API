
import express from 'express';
import {buscarPokes, buscarPokemonsPorNome, buscarPokePorId} from "./servicos/servico.js"
const app = express();

const buscarPokemonsPorNome = (nomepoke) => {
    return ColeçaoPokemon.filter(u => u.pokemon.toLowerCase().includes(nomepoke.toLowerCase()));
}

app.get('/pokemons', (req, res) => {
    const nomepoke = req.query.busca;
    const resultado = nomepoke ? buscarPokemonsPorNome(nomepoke) : buscarPokes;
    if (resultado.length > 0) {
        res.json(resultado);
    }else {
        res.status(404).send({ "erro": "Nenhum Pokemón encontrado"});
    }
})

app.get('/pokemons/:idpoke', (req, res) => {
    const idPoke = parseInt(req.params.idpoke)
    const poke = buscarPokePorId(idPoke);
    if (!(isNaN(idPoke))) {
        poke = ColeçaoPokemon.find(u => u.id === idPoke);
        if (!poke) {
            mensagemErro = "Pokemón não encontrado";
        }
    } else {
        mensagemErro = "Requisição inválida";
    }
    if (poke) {
        res.json(poke);
    } else {
        res.status(404),json({"erro": mensagemErro});
    }
})

app.listen(8080, () => {
    let data = new Date()
    console.log("Servidor iniciado na porta 8080" + data);
})

//import colecaoUf from "./dados/dados.js";
import express from 'express';
import { buscarUfs, buscarUfsPorId, buscarUfsPorNome } from './servicos/servico.js';

const app = express();

app.get('/ufs', (req, res) => {
    const nomeUf = req.query.busca;
    const resultado = nomeUf ? buscarUfsPorNome(nomeUf) : buscarUfs();

    if (resultado.length > 0) {
        res.json(resultado);
    } else {
        res.status(404).send({ "erro": "Nenhuma UF encontrada" })
    }
});

app.get('/ufs/:iduf', (req, res) => {
    const idUf = parseInt(req.params.iduf);
    const uf = buscarUfsPorId(idUf);

    if (uf) {
        res.json(uf)
    } else if(isNaN(idUf)) {
        res.status(400).json({ "erro": "Requisição inválida" });
    }else{
        res.status(404).json({ "erro": "UF não encontrada" });
    }
})

app.listen(8080, () => {
    let data = new Date();
    console.log("Servidor iniciado na porta 8080 em: " + data);
})