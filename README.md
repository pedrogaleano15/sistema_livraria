# Sistema de Livraria (API de Biblioteca)

API REST para controle de empréstimos de livros de uma biblioteca, construída com [Fastify](https://fastify.dev/). Permite cadastrar livros, listar o acervo, atualizar e remover livros, além de registrar empréstimos e devoluções.

## Tecnologias

- [Node.js](https://nodejs.org/) (ES Modules)
- [Fastify](https://fastify.dev/) — micro framework web
- [pg](https://node-postgres.com/) — driver do PostgreSQL (backend opcional)
- [dotenv](https://github.com/motdotla/dotenv) — carregamento de variáveis de ambiente

## Persistência de dados

O projeto possui duas implementações de banco de dados:

- **`database-memory.js`** (padrão, usado pelo `server.js`): guarda os livros em memória (um `Map`), sem depender de nenhum serviço externo. Os dados são perdidos a cada reinicialização do servidor — ideal para rodar e testar a API rapidamente.
- **`database-postgresql.js`** (opcional/em construção): implementação inicial de persistência usando PostgreSQL. Hoje ela implementa apenas `list` e `create`; ainda faltam `update`, `delete` e `findById` para cobrir todos os endpoints, por isso ainda não está conectada ao `server.js`. Fica disponível no repositório como base para quem quiser evoluir a API para usar um banco de verdade.

## Instalação

```bash
npm install
```

## Como executar

```bash
npm run dev
```

O comando acima roda `node --watch server.js`, reiniciando o servidor automaticamente a cada alteração no código. Por padrão a API sobe em `http://localhost:3000`.

## Variáveis de ambiente

Copie o arquivo de exemplo e ajuste os valores conforme necessário:

```bash
cp .env.example .env
```

| Variável      | Descrição                                            | Obrigatória?                      |
|---------------|-------------------------------------------------------|------------------------------------|
| `PORT`        | Porta em que o servidor Fastify vai escutar           | Não (padrão: `3000`)               |
| `DB_host`     | Host do PostgreSQL                                     | Apenas se for usar `database-postgresql.js` |
| `DB_port`     | Porta do PostgreSQL                                     | Apenas se for usar `database-postgresql.js` |
| `DB_user`     | Usuário do PostgreSQL                                   | Apenas se for usar `database-postgresql.js` |
| `DB_password` | Senha do PostgreSQL                                     | Apenas se for usar `database-postgresql.js` |
| `DB_database` | Nome do banco de dados PostgreSQL                       | Apenas se for usar `database-postgresql.js` |

## Endpoints

Todos os exemplos de requisição também estão disponíveis em [`routes.http`](./routes.http) (compatível com a extensão REST Client do VS Code).

### `GET /`

Endpoint de health check, apenas confirma que a API está no ar.

### `GET /books`

Lista todos os livros cadastrados.

### `POST /books`

Cadastra um novo livro.

**Body:**
```json
{
  "title": "Dom Casmurro",
  "author": "Machado de Assis",
  "year": 1899,
  "category": "Romance"
}
```

Regras de validação:
- `title`, `author`, `year` e `category` são obrigatórios (`400` se algum faltar).
- `year` precisa ser numérico e maior que `0` (`400` caso contrário).
- Não é permitido cadastrar dois livros com o mesmo título e autor (`400` em caso de duplicidade).

Retorna `201` quando o livro é criado com sucesso.

### `PUT /books/:bookId`

Atualiza os dados (`title`, `author`, `year`, `category`) de um livro existente. Segue as mesmas regras de validação do `POST`. Retorna `404` se o livro não existir e `204` em caso de sucesso.

### `DELETE /books/:bookId`

Remove um livro do acervo. Retorna `404` se o livro não existir, `404` se o livro estiver emprestado (não pode ser removido) e `204` em caso de sucesso.

### `PATCH /books/:bookId/borrow`

Registra o empréstimo de um livro.

**Body:**
```json
{
  "name": "Marta"
}
```

Retorna `404` se o livro não existir ou já estiver emprestado, `400` se o `name` não for informado, e `200` em caso de sucesso.

### `PATCH /books/:bookId/return`

Registra a devolução de um livro. Retorna `404` se o livro não existir ou já estiver disponível, e `200` em caso de sucesso.

## Estrutura do livro

```json
{
  "id": "uuid gerado automaticamente",
  "title": "string",
  "author": "string",
  "year": "number",
  "category": "string",
  "available": "boolean",
  "borrowedBy": "string | null"
}
```
