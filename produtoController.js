const produtoModel = require('../model/produtoModel');

function listarProdutos(req, res) {
  const lista = produtoModel.buscarTodos();
  res.status(200).json(lista);
}

function obterProdutoPorId(req, res) {
  const { id } = req.params;
  const produto = produtoModel.buscarPorId(id);

  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }

  return res.status(200).json(produto);
}

function cadastrarProduto(req, res) {
  const { nome, categoria, preco, estoque } = req.body;

  if (!nome || !categoria || preco === undefined || estoque === undefined) {
    return res.status(400).json({ mensagem: 'Preencha nome, categoria, preco e estoque' });
  }

  const criado = produtoModel.criarProduto({ nome, categoria, preco, estoque });
  return res.status(201).json(criado);
}

module.exports = {
  listarProdutos,
  obterProdutoPorId,
  cadastrarProduto
};
