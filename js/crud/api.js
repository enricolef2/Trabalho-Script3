import { API_URL, API_KEY } from './config.js';

function montarCabecalhos(temCorpo) {
  const cabecalhos = { apikey: API_KEY };
  if (temCorpo) {
    cabecalhos['Content-Type'] = 'application/json';
  }
  cabecalhos.Prefer = 'return=representation';
  return cabecalhos;
}

async function requisitar(url, opcoes) {
  const resposta = await fetch(url, opcoes);
  if (!resposta.ok) {
    let detalhe = '';
    try {
      const erro = await resposta.json();
      detalhe = erro.message || '';
    } catch (e) {
      detalhe = '';
    }
    throw new Error(`erro ${resposta.status} ${detalhe}`.trim());
  }
  return await resposta.json();
}

export async function listarFilmes(busca) {
  let url = `${API_URL}?select=*&order=id.desc`;
  if (busca) {
    url = url + `&titulo=ilike.*${encodeURIComponent(busca)}*`;
  }
  return await requisitar(url, {
    method: 'GET',
    headers: montarCabecalhos(false)
  });
}

export async function criarFilme(dados) {
  return await requisitar(API_URL, {
    method: 'POST',
    headers: montarCabecalhos(true),
    body: JSON.stringify(dados)
  });
}

export async function alterarFilme(id, dados) {
  const alterados = await requisitar(`${API_URL}?id=eq.${id}`, {
    method: 'PATCH',
    headers: montarCabecalhos(true),
    body: JSON.stringify(dados)
  });
  if (alterados.length === 0) {
    throw new Error('nenhum registro foi alterado');
  }
  return alterados;
}

export async function excluirFilme(id) {
  const excluidos = await requisitar(`${API_URL}?id=eq.${id}`, {
    method: 'DELETE',
    headers: montarCabecalhos(false)
  });
  if (excluidos.length === 0) {
    throw new Error('nenhum registro foi excluído');
  }
  return excluidos;
}
