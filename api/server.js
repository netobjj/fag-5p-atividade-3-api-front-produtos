// Inicialização e configuração do servidor.
const express = require("express");
const produtosRoutes = require("./routes/produtosRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/produtos", produtosRoutes);

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
