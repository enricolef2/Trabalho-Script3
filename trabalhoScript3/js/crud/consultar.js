import { listarFilmes } from './api.js';
import { mostrarMensagem, renderizarLista } from './util.js';

const formularioBusca = document.querySelector('#busca');
const campoTermo = document.querySelector('#termo');
const botaoLimpar = document.querySelector('#limpar');
const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');

formularioBusca.addEventListener('submit', buscar);
botaoLimpar.addEventListener('click', limparBusca);

function buscar(evento) {
  evento.preventDefault();
  carregarFilmes();
}

function limparBusca() {
  campoTermo.value = '';
  carregarFilmes();
}

async function carregarFilmes() {
  mostrarMensagem(mensagem, 'Carregando filmes...', false);
  try {
    const filmes = await listarFilmes(campoTermo.value.trim());
    renderizarLista(lista, filmes);
    if (filmes.length === 0) {
      mostrarMensagem(mensagem, 'Nenhum filme encontrado.', false);
    } else {
      mostrarMensagem(mensagem, `Filmes encontrados: ${filmes.length}`, false);
    }
  } catch (erro) {
    lista.innerHTML = '';
    mostrarMensagem(mensagem, `Erro ao carregar os filmes (${erro.message}).`, true);
  }
}

carregarFilmes();
