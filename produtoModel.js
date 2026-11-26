const produtos = require('./produtos.json');

function buscarTodos() {
  return produtos;
}

function buscarPorId(id) {
  return produtos.find((item) => item.id === Number(id));
}

function criarProduto(dados) {
  let maiorId = 0;
  for (const item of produtos) {
    if (item.id > maiorId) {
      maiorId = item.id;
    }
  }

  const novo = {
    id: maiorId + 1,
    nome: dados.nome,
    categoria: dados.categoria,
    preco: Number(dados.preco),
    estoque: Number(dados.estoque)
  };

  produtos.push(novo);
  return novo;
}

module.exports = {
  buscarTodos,
  buscarPorId,
  criarProduto
};
