# CRUD de Produtos - COMO USAR essa jossa??

- `api/` — backend Express (porta 3000). Organizado em camadas: `routes/` → `controllers/` → `services/` → `repositories/` → `data/`. Os dados ficam em um banco SQLite (`api/data/database.db`, criado automaticamente com a tabela `products`).
- `frontend/` — interface em React + Vite

## Como rodar

Em um terminal, suba a API, morreu meu JSON kkk:

```bash
cd api
npm install
npm run dev
```

Em outro terminal, suba o frontend barrela que eu fiz:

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

## Implementei umas rewgrinhas de negócio (camada Service)

Validadas no cadastro e na atualização. Se alguma falhar, a API responde `400` (sempre esqueço esses status code) e nada é gravado no banco (pois não passou pelas regras de negócio, pelo core, o coracaumm):

- O nome não pode ser vazio nem conter apenas espaços.
- O preço deve ser um valor numérico válido.
- O preço não pode ser negativo.
