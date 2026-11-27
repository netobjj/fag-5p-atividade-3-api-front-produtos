// Camada de controller: recebe as requisições HTTP, chama o service
// e devolve a resposta com o status adequado.
const produtosService = require("../services/produtosService");
const { ValidacaoError } = produtosService;

function listar(req, res) {
  try {
    const produtos = produtosService.listar();
    res.status(200).json(produtos);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível listar os produtos." });
  }
}

function buscarPorId(req, res) {
  try {
    const produto = produtosService.buscarPorId(req.params.id);

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado." });
    }

    res.status(200).json(produto);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível consultar o produto." });
  }
}

function criar(req, res) {
  try {
    const novoProduto = produtosService.criar(req.body);
    res.status(201).json(novoProduto);
  } catch (erro) {
    if (erro instanceof ValidacaoError) {
      return res.status(400).json({ erro: erro.message });
    }
    res.status(500).json({ erro: "Não foi possível cadastrar o produto." });
  }
}

function atualizar(req, res) {
  try {
    const produtoAtualizado = produtosService.atualizar(req.params.id, req.body);

    if (!produtoAtualizado) {
      return res.status(404).json({ erro: "Produto não encontrado." });
    }

    res.status(200).json(produtoAtualizado);
  } catch (erro) {
    if (erro instanceof ValidacaoError) {
      return res.status(400).json({ erro: erro.message });
    }
    res.status(500).json({ erro: "Não foi possível atualizar o produto." });
  }
}

function excluir(req, res) {
  try {
    const excluido = produtosService.excluir(req.params.id);

    if (!excluido) {
      return res.status(404).json({ erro: "Produto não encontrado." });
    }

    res.status(200).json({ mensagem: "Produto excluído com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível excluir o produto." });
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
