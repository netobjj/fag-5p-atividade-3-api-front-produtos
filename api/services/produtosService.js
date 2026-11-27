// Camada de serviço: regras de negócio. Valida os dados antes de
// chamar o repository, então produtos inválidos nunca chegam ao banco.
const produtosRepository = require("../repositories/produtosRepository");

class ValidacaoError extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ValidacaoError";
  }
}

function validarProduto({ nome, preco } = {}) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw new ValidacaoError("O nome do produto não pode ser vazio.");
  }
  if (typeof preco !== "number" || !Number.isFinite(preco)) {
    throw new ValidacaoError("O preço deve ser um valor numérico válido.");
  }
  if (preco < 0) {
    throw new ValidacaoError("O preço do produto não pode ser negativo.");
  }

  return { nome: nome.trim(), preco };
}

function listar() {
  return produtosRepository.listar();
}

function buscarPorId(id) {
  return produtosRepository.buscarPorId(id) ?? null;
}

function criar(dados) {
  const produto = validarProduto(dados);
  return produtosRepository.criar(produto);
}

function atualizar(id, dados) {
  const produto = validarProduto(dados);
  return produtosRepository.atualizar(id, produto) ?? null;
}

function excluir(id) {
  return produtosRepository.excluir(id);
}

module.exports = {
  ValidacaoError,
  validarProduto,
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
