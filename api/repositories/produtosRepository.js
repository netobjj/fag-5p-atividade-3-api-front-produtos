const db = require("../data/database");

const sql = {
  listar: db.prepare("SELECT id, nome, preco FROM products ORDER BY id"),
  buscarPorId: db.prepare("SELECT id, nome, preco FROM products WHERE id = ?"),
  criar: db.prepare("INSERT INTO products (nome, preco) VALUES (@nome, @preco)"),
  atualizar: db.prepare("UPDATE products SET nome = @nome, preco = @preco WHERE id = @id"),
  excluir: db.prepare("DELETE FROM products WHERE id = ?"),
};

function listar() {
  return sql.listar.all();
}

function buscarPorId(id) {
  return sql.buscarPorId.get(id);
}

function criar({ nome, preco }) {
  const resultado = sql.criar.run({ nome, preco });
  return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, { nome, preco }) {
  const resultado = sql.atualizar.run({ id, nome, preco });
  return resultado.changes > 0 ? buscarPorId(id) : undefined;
}

function excluir(id) {
  return sql.excluir.run(id).changes > 0;
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
