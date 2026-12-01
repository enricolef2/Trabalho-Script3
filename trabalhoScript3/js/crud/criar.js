import { criarFilme } from './api.js';
import { mostrarMensagem, lerFormulario } from './util.js';

const formulario = document.querySelector('#formulario');
const mensagem = document.querySelector('#mensagem');
const botaoEnviar = document.querySelector('#enviar');

formulario.addEventListener('submit', enviar);

async function enviar(evento) {
  evento.preventDefault();
  const dados = lerFormulario(formulario);

  if (!dados.titulo || !dados.diretor) {
    mostrarMensagem(mensagem, 'Preencha o título e o diretor.', true);
    return;
  }

  botaoEnviar.disabled = true;
  try {
    await criarFilme(dados);
    formulario.reset();
    mostrarMensagem(mensagem, 'Filme cadastrado com sucesso! Você pode cadastrar outro.', false);
  } catch (erro) {
    mostrarMensagem(mensagem, `Não foi possível cadastrar o filme (${erro.message}).`, true);
  }
  botaoEnviar.disabled = false;
}
