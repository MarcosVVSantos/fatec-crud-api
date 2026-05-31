# fatec-crud-api

API REST em Node.js + Express com CRUD para clientes e pedidos, conectada ao PostgreSQL via Supabase.

## Pré-requisitos

- Node.js 18+
- Conta no [Supabase](https://supabase.com) com as tabelas `clientes` e `pedidos` criadas

## Instalação

```bash
npm install
```

Copie o `.env.example` para `.env` e preencha com sua `DATABASE_URL` do Supabase:

```bash
cp .env.example .env
```

## Execução

```bash
# Produção
npm start

# Desenvolvimento (hot reload)
npm run dev
```

## Rotas

### Clientes (`/clientes`)

| Método | Rota         | Descrição             |
|--------|--------------|-----------------------|
| GET    | /clientes    | Lista todos           |
| GET    | /clientes/:id| Busca por ID          |
| POST   | /clientes    | Cria novo cliente     |
| PUT    | /clientes/:id| Atualiza cliente      |
| DELETE | /clientes/:id| Remove cliente        |

### Pedidos (`/pedidos`)

| Método | Rota        | Descrição                          |
|--------|-------------|------------------------------------|
| GET    | /pedidos    | Lista todos (com nome do cliente)  |
| GET    | /pedidos/:id| Busca por ID                       |
| POST   | /pedidos    | Cria novo pedido                   |
| PUT    | /pedidos/:id| Atualiza pedido                    |
| DELETE | /pedidos/:id| Remove pedido                      |

## Tabelas no Supabase

```sql
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INT REFERENCES clientes(id) ON DELETE CASCADE,
    descricao TEXT NOT NULL,
    valor NUMERIC(10, 2) NOT NULL,
    criado_em TIMESTAMP DEFAULT NOW()
);
```
