# CRUD de Produtos

- `api/` — backend Express (porta 3000). Organizado em camadas: `routes/` → `controllers/` → `services/` → `data/`. Os dados ficam em `api/data/db.json`, servido pelo JSON Server (porta 3001).
- `frontend/` — interface em React + Vite

## Como rodar

Em um terminal, suba a API e o JSON Server:

```bash
cd api
npm install
npm run dev
```

Em outro terminal, suba o frontend:

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173.

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | /api/produtos | Lista todos os produtos |
| GET | /api/produtos/:id | Consulta um produto |
| POST | /api/produtos | Cadastra um produto (`{ "nome": "...", "preco": 0 }`) |
| PUT | /api/produtos/:id | Atualiza nome e preço |
| DELETE | /api/produtos/:id | Exclui um produto |
