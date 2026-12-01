export function mostrarMensagem(elemento, texto, ehErro) {
  elemento.textContent = texto;
  elemento.className = ehErro ? 'mensagem erro' : 'mensagem ok';
}

function criarParagrafo(texto) {
  const paragrafo = document.createElement('p');
  paragrafo.textContent = texto;
  return paragrafo;
}

export function criarCartao(filme) {
  const cartao = document.createElement('article');
  cartao.className = 'cartao';

  const titulo = document.createElement('h3');
  titulo.textContent = `${filme.titulo} (${filme.ano})`;
  cartao.appendChild(titulo);

  cartao.appendChild(criarParagrafo(`Diretor(a): ${filme.diretor}`));
  cartao.appendChild(criarParagrafo(`Gênero: ${filme.genero}`));

  const nota = filme.nota === null ? 'sem nota' : filme.nota;
  cartao.appendChild(criarParagrafo(`Nota: ${nota}`));

  const assistido = filme.assistido ? 'Sim' : 'Não';
  cartao.appendChild(criarParagrafo(`Já assisti: ${assistido}`));

  if (filme.sinopse) {
    cartao.appendChild(criarParagrafo(filme.sinopse));
  }
  return cartao;
}

export function renderizarLista(container, filmes, adicionarAcoes) {
  container.innerHTML = '';
  filmes.forEach(function (filme) {
    const cartao = criarCartao(filme);
    if (adicionarAcoes) {
      adicionarAcoes(cartao, filme);
    }
    container.appendChild(cartao);
  });
}

export function criarBotao(texto, classe, aoClicar) {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = classe;
  botao.textContent = texto;
  botao.addEventListener('click', aoClicar);
  return botao;
}

export function lerFormulario(formulario) {
  const campos = formulario.elements;
  return {
    titulo: campos.titulo.value.trim(),
    diretor: campos.diretor.value.trim(),
    ano: Number(campos.ano.value),
    genero: campos.genero.value,
    nota: campos.nota.value === '' ? null : Number(campos.nota.value),
    assistido: campos.assistido.checked,
    sinopse: campos.sinopse.value.trim()
  };
}

export function preencherFormulario(formulario, filme) {
  const campos = formulario.elements;
  campos.codigo.value = filme.id;
  campos.titulo.value = filme.titulo;
  campos.diretor.value = filme.diretor;
  campos.ano.value = filme.ano;
  campos.genero.value = filme.genero;
  campos.nota.value = filme.nota === null ? '' : filme.nota;
  campos.assistido.checked = filme.assistido;
  campos.sinopse.value = filme.sinopse || '';
}
