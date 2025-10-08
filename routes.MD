// ...existing code...

# Documentação de Rotas - projectnuntium

Base: `/api`  
Servidor de entrada: [`src/server.js`](src/server.js)  
App Express: [`src/app.js`](src/app.js)

## Visão geral dos arquivos relacionados
- Rotas produtos: [`src/modules/products/product.routes.js`](src/modules/products/product.routes.js)  
- Controller produtos: [`productController.getAllProducts`](src/modules/products/product.controller.js) — [`src/modules/products/product.controller.js`](src/modules/products/product.controller.js)  
- Service produtos: [`productService.findAll`](src/modules/products/product.service.js), [`productService.create`](src/modules/products/product.service.js) — [`src/modules/products/product.service.js`](src/modules/products/product.service.js)  
- Rotas usuários: [`src/modules/users/user.routes.js`](src/modules/users/user.routes.js)  
- Controller usuários: [`userController.createUser`](src/modules/users/user.controller.js), [`userController.getAllUsers`](src/modules/users/user.controller.js), [`userController.getUserById`](src/modules/users/user.controller.js), [`userController.updateUser`](src/modules/users/user.controller.js), [`userController.deleteUser`](src/modules/users/user.controller.js) — [`src/modules/users/user.controller.js`](src/modules/users/user.controller.js)  
- Service usuários: [`userService.create`](src/modules/users/user.service.js), [`userService.findAll`](src/modules/users/user.service.js), [`userService.findById`](src/modules/users/user.service.js), [`userService.update`](src/modules/users/user.service.js), [`userService.remove`](src/modules/users/user.service.js) — [`src/modules/users/user.service.js`](src/modules/users/user.service.js)  
- Modelos Prisma: [`Product`](prisma/schema.prisma), [`User`](prisma/schema.prisma), [`ProductCategory`](prisma/schema.prisma), [`Situation`](prisma/schema.prisma) — [`prisma/schema.prisma`](prisma/schema.prisma)

---

## Endpoints - Produtos

### GET /api/products
- Descrição: Lista produtos com paginação e inclui `category` e `situation`.
- Query params:
  - `page` (opcional, default 1)
  - `limit` (opcional, default 10)
- Respostas:
  - 200: array de produtos (inclui relacionamentos)
- Handlers:
  - Controller: [`productController.getAllProducts`](src/modules/products/product.controller.js)
  - Service: [`productService.findAll`](src/modules/products/product.service.js)
- Modelo relacionado: [`Product`](prisma/schema.prisma)

Exemplo de uso:
```json
GET /api/products?page=1&limit=10
```

---

### POST /api/products
- Descrição: Cria um novo produto.
- Body (exemplo):
```json
{
  "name": "Produto A",
  "productCategoryId": 1,
  "situationId": 1
}
```
- Respostas:
  - 201: objeto do produto criado
  - 500: erro na criação
- Handlers:
  - Controller: [`productController.createProduct`](src/modules/products/product.controller.js)
  - Service: [`productService.create`](src/modules/products/product.service.js)
- Observação: `productCategoryId` e `situationId` devem referenciar registros válidos em [`ProductCategory`](prisma/schema.prisma) e [`Situation`](prisma/schema.prisma).

---

## Endpoints - Usuários

### POST /api/users
- Descrição: Cria um usuário. A senha é criptografada antes de salvar.
- Body (exemplo):
```json
{
  "name": "Fulano",
  "email": "fulano@example.com",
  "password": "senha123",
  "situationId": 1
}
```
- Respostas:
  - 201: usuário criado (senha não é retornada)
  - 500: erro na criação
- Handlers:
  - Controller: [`userController.createUser`](src/modules/users/user.controller.js)
  - Service: [`userService.create`](src/modules/users/user.service.js)
- Modelo relacionado: [`User`](prisma/schema.prisma)

---

### GET /api/users
- Descrição: Lista usuários com paginação. A senha nunca é exposta.
- Query params:
  - `page` (opcional, default 1)
  - `limit` (opcional, default 10)
- Respostas:
  - 200: array de usuários (campos: id, name, email, situation)
  - 500: erro ao buscar
- Handlers:
  - Controller: [`userController.getAllUsers`](src/modules/users/user.controller.js)
  - Service: [`userService.findAll`](src/modules/users/user.service.js)

Exemplo de uso:
```json
GET /api/users?page=2&limit=20
```

---

### GET /api/users/:id
- Descrição: Retorna usuário por ID (sem senha).
- Path params:
  - `id` (inteiro)
- Respostas:
  - 200: usuário
  - 404: usuário não encontrado
  - 500: erro no servidor
- Handlers:
  - Controller: [`userController.getUserById`](src/modules/users/user.controller.js)
  - Service: [`userService.findById`](src/modules/users/user.service.js)

---

### PUT /api/users/:id
- Descrição: Atualiza dados do usuário. Se `password` for enviada, será criptografada.
- Body (exemplo parcial):
```json
{
  "name": "Novo Nome",
  "password": "novaSenha"
}
```
- Respostas:
  - 200: usuário atualizado (senha não é retornada)
  - 500: erro na atualização
- Handlers:
  - Controller: [`userController.updateUser`](src/modules/users/user.controller.js)
  - Service: [`userService.update`](src/modules/users/user.service.js)

---

### DELETE /api/users/:id
- Descrição: Remove usuário por ID.
- Respostas:
  - 204: removido com sucesso (No Content)
  - 500: erro ao deletar
- Handlers:
  - Controller: [`userController.deleteUser`](src/modules/users/user.controller.js)
  - Service: [`userService.remove`](src/modules/users/user.service.js)

---

## Observações operacionais
- Variáveis de ambiente: veja `.env.example` — [`.env.example`](.env.example)  
- Prisma:
  - Gerador / client: [`prisma/schema.prisma`](prisma/schema.prisma)  
  - Migrations: [`prisma/migrations/20251007171301_init/migration.sql`](prisma/migrations/20251007171301_init/migration.sql)
- Docker:
  - Dockerfile: [`Dockerfile`](Dockerfile)
  - docker-compose: [`docker-compose.yml`](docker-compose.yml)
- Scripts npm: [`package.json`](package.json) — start, dev, seed

// ...existing code...

# Rota: Listar IDs das categorias de produtos

Descrição
- Retorna uma lista com os IDs das categorias de produtos cadastradas.

Endpoint
- Método: GET
- URL: /api/categories/ids

Parâmetros
- Nenhum.

Autenticação
- Não implementada por padrão. Ajuste conforme as regras do projeto (middleware de auth).

Resposta de sucesso (200)
- Conteúdo: JSON array de strings (IDs)
- Exemplo:
  ```json
  ["64f1a2b3c4d5e6f789012345", "64f1a2b3c4d5e6f789012346"]
  ```

Comportamento e observações
- Implementação padrão tenta usar um model Category (ex.: Mongoose).  
- Se o model não for encontrado, a rota devolve um array vazio (`[]`) como fallback.  
- Em caso de erro interno retorna status 500 e um objeto com a mensagem de erro:
  ```json
  { "error": "Erro interno" }
  ```

Integração no app
- Exemplo de registro (arquivo principal do app, ex: `src/app.js` ou `server.js`):
  ```javascript
  const categoryRoutes = require('./src/modules/categories/category.routes');
  app.use('/api', categoryRoutes); // GET /api/categories/ids
  ```
- Se o controller `listCategoryIds` estiver em `src/modules/products/product.controller.js`, ajuste a rota para usar esse controller ou mova a função para `modules/categories`.

Sugestões
- Adicionar autenticação/autorização se o endpoint for sensível.
- Validar e padronizar o formato dos IDs retornados (ex.: strings).
- Adicionar testes unitários/integração cobrindo resposta vazia, sucesso e erro 500.