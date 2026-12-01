import { listarFilmes, alterarFilme } from './api.js';
import { mostrarMensagem, renderizarLista, criarBotao, lerFormulario, preencherFormulario } from './util.js';

const areaLista = document.querySelector('#area-lista');
const lista = document.querySelector('#lista');
const formulario = document.querySelector('#formulario');
const botaoCancelar = document.querySelector('#cancelar');
const botaoSalvar = document.querySelector('#salvar');
const mensagem = document.querySelector('#mensagem');

let filmes = [];

formulario.addEventListener('submit', salvar);
botaoCancelar.addEventListener('click', cancelar);

async function carregarFilmes() {
  try {
    filmes = await listarFilmes('');
    renderizarLista(lista, filmes, adicionarBotaoEditar);
    if (filmes.length === 0) {
      mostrarMensagem(mensagem, 'Nenhum filme cadastrado.', false);
    }
  } catch (erro) {
    mostrarMensagem(mensagem, `Erro ao carregar os filmes (${erro.message}).`, true);
  }
}

function adicionarBotaoEditar(cartao, filme) {
  const botao = criarBotao('Editar', 'btn', function () {
    prepararEdicao(filme.id);
  });
  cartao.appendChild(botao);
}

function prepararEdicao(id) {
  const filme = filmes.find(function (item) {
    return item.id === id;
  });
  if (!filme) {
    return;
  }
  preencherFormulario(formulario, filme);
  areaLista.hidden = true;
  formulario.hidden = false;
  mostrarMensagem(mensagem, 'Altere os dados e clique em salvar.', false);
}

function cancelar() {
  formulario.hidden = true;
  areaLista.hidden = false;
  mostrarMensagem(mensagem, 'Edição cancelada. Escolha um filme para editar.', false);
}

async function salvar(evento) {
  evento.preventDefault();
  const dados = lerFormulario(formulario);
  const id = formulario.elements.codigo.value;

  if (!dados.titulo || !dados.diretor) {
    mostrarMensagem(mensagem, 'Preencha o título e o diretor.', true);
    return;
  }

  botaoSalvar.disabled = true;
  try {
    await alterarFilme(id, dados);
    formulario.hidden = true;
    areaLista.hidden = false;
    await carregarFilmes();
    mostrarMensagem(mensagem, 'Filme alterado com sucesso! Escolha outro filme para editar.', false);
  } catch (erro) {
    mostrarMensagem(mensagem, `Não foi possível alterar o filme (${erro.message}).`, true);
  }
  botaoSalvar.disabled = false;
}

mostrarMensagem(mensagem, 'Escolha um filme para editar.', false);
carregarFilmes();
