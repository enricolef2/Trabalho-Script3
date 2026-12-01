import { listarFilmes, excluirFilme } from './api.js';
import { mostrarMensagem, renderizarLista, criarBotao } from './util.js';

const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');

async function carregarFilmes() {
  try {
    const filmes = await listarFilmes('');
    renderizarLista(lista, filmes, adicionarBotaoExcluir);
    return filmes.length;
  } catch (erro) {
    mostrarMensagem(mensagem, `Erro ao carregar os filmes (${erro.message}).`, true);
    return -1;
  }
}

function adicionarBotaoExcluir(cartao, filme) {
  const botao = criarBotao('Excluir', 'btn danger', function () {
    excluir(filme);
  });
  cartao.appendChild(botao);
}

async function excluir(filme) {
  if (!confirm(`Deseja realmente excluir "${filme.titulo}"?`)) {
    return;
  }
  try {
    await excluirFilme(filme.id);
    const restantes = await carregarFilmes();
    if (restantes === 0) {
      mostrarMensagem(mensagem, 'Filme excluído com sucesso! Não há mais filmes cadastrados.', false);
    } else if (restantes > 0) {
      mostrarMensagem(mensagem, 'Filme excluído com sucesso! Escolha outro filme para excluir.', false);
    }
  } catch (erro) {
    mostrarMensagem(mensagem, `Não foi possível excluir o filme (${erro.message}).`, true);
  }
}

mostrarMensagem(mensagem, 'Escolha um filme para excluir.', false);
carregarFilmes().then(function (total) {
  if (total === 0) {
    mostrarMensagem(mensagem, 'Nenhum filme cadastrado.', false);
  }
});
