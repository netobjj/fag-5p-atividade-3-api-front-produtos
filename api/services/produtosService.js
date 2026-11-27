// Camada de serviço: regras de negócio e operações CRUD sobre os dados.
// Os dados ficam em data/db.json, servido pelo JSON Server.
const DB_URL = "http://localhost:3001/produtos";

// Valida nome e preço. Retorna a mensagem de erro ou null se estiver tudo certo.
function validarProduto(nome, preco) {
  if (!nome || typeof nome !== "string") {
    return "O campo 'nome' é obrigatório.";
  }
  if (typeof preco !== "number" || preco < 0) {
    return "O campo 'preco' deve ser um número maior ou igual a zero.";
  }
  return null;
}

async function listar() {
  const response = await fetch(DB_URL);

  if (!response.ok) {
    throw new Error(`Erro no banco de dados: ${response.status}`);
  }

  return response.json();
}

// Retorna o produto ou null quando ele não existe.
async function buscarPorId(id) {
  const response = await fetch(`${DB_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Erro no banco de dados: ${response.status}`);
  }

  return response.json();
}

async function criar({ nome, preco }) {
  const response = await fetch(DB_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, preco }),
  });

  if (!response.ok) {
    throw new Error(`Erro no banco de dados: ${response.status}`);
  }

  return response.json();
}

// Retorna o produto atualizado ou null quando ele não existe.
async function atualizar(id, { nome, preco }) {
  const produto = await buscarPorId(id);

  if (!produto) {
    return null;
  }

  const response = await fetch(`${DB_URL}/${produto.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, preco }),
  });

  if (!response.ok) {
    throw new Error(`Erro no banco de dados: ${response.status}`);
  }

  return response.json();
}

// Retorna true se excluiu ou false quando o produto não existe.
async function excluir(id) {
  const produto = await buscarPorId(id);

  if (!produto) {
    return false;
  }

  const response = await fetch(`${DB_URL}/${produto.id}`, { method: "DELETE" });

  if (!response.ok) {
    throw new Error(`Erro no banco de dados: ${response.status}`);
  }

  return true;
}

module.exports = {
  validarProduto,
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
