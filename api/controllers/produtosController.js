// Camada de controller: recebe as requisições HTTP, chama o service
// e devolve a resposta com o status adequado.
const produtosService = require("../services/produtosService");

async function listar(req, res) {
  try {
    const produtos = await produtosService.listar();
    res.status(200).json(produtos);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível listar os produtos." });
  }
}

async function buscarPorId(req, res) {
  try {
    const produto = await produtosService.buscarPorId(req.params.id);

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado." });
    }

    res.status(200).json(produto);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível consultar o produto." });
  }
}

async function criar(req, res) {
  const { nome, preco } = req.body ?? {};
  const erro = produtosService.validarProduto(nome, preco);

  if (erro) {
    return res.status(400).json({ erro });
  }

  try {
    const novoProduto = await produtosService.criar({ nome, preco });
    res.status(201).json(novoProduto);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível cadastrar o produto." });
  }
}

async function atualizar(req, res) {
  const { nome, preco } = req.body ?? {};
  const erro = produtosService.validarProduto(nome, preco);

  if (erro) {
    return res.status(400).json({ erro });
  }

  try {
    const produtoAtualizado = await produtosService.atualizar(req.params.id, { nome, preco });

    if (!produtoAtualizado) {
      return res.status(404).json({ erro: "Produto não encontrado." });
    }

    res.status(200).json(produtoAtualizado);
  } catch (erro) {
    res.status(500).json({ erro: "Não foi possível atualizar o produto." });
  }
}

async function excluir(req, res) {
  try {
    const excluido = await produtosService.excluir(req.params.id);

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
