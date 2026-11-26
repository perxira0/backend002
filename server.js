const express = require('express');
const produtoController = require('../controller/produtoController');

const app = express();
const porta = 3366;

app.use(express.json());

app.get('/produtos', produtoController.listarProdutos);
app.get('/produtos/:id', produtoController.obterProdutoPorId);
app.post('/produtos', produtoController.cadastrarProduto);

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});
