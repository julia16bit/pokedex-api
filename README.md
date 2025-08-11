<h2 align="center">🕹️ PokeDex Manager API</h2>
 <p align="center"> API REST completa para gerenciamento de coleções de Pokémon, permitindo que usuários autenticados criem Pokédexes personalizadas e organizem suas capturas com apelidos e anotações. As informações oficiais de Pokémon (sprites, tipos e nomes) são obtidas através da <a href="https://pokeapi.co/">PokeAPI</a> via a biblioteca <a href="https://github.com/Gabb-c/pokenode-ts">pokenode-ts</a>. </p>
  
<p align="center"> 
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-2E3849?style=for-the-badge&logo=node.js&logoColor=white&color=2E3849&labelColor=2E3849" />
  <img alt="Fastify" src="https://img.shields.io/badge/Fastify-2E3849?style=for-the-badge&logo=fastify&logoColor=white&color=2E3849&labelColor=2E3849" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-2E3849?style=for-the-badge&logo=postgresql&logoColor=white&color=2E3849&labelColor=2E3849" />
  <img alt="Drizzle ORM" src="https://img.shields.io/badge/Drizzle-2E3849?style=for-the-badge&logo=databricks&logoColor=white&color=2E3849&labelColor=2E3849" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-2E3849?style=for-the-badge&logo=typescript&logoColor=white&color=2E3849&labelColor=2E3849" />
</p>

## Descrição

Uma API REST em Node.js + TypeScript que permite a criação e gerenciamento de Pokédexes personalizadas.
Cada usuário autenticado pode registrar suas capturas, dar apelidos, adicionar anotações e manter um histórico preciso de quando cada Pokémon foi obtido.

Os dados oficiais — incluindo sprites e tipos — são obtidos automaticamente da PokéAPI através da biblioteca pokenode-ts, garantindo fidelidade ao universo Pokémon.

## Tecnologias Utilizadas

| Categoria                                   | Tecnologia                             | Descrição                                    |
| ------------------------------------------- | -------------------------------------- | -------------------------------------------- |
| ⚡ Runtime e Framework                     | Node.js 18+                            | Ambiente de execução JavaScript              |
| ⚡ Framework Web                           | Fastify                                | Framework web de alta performance            |
| 📁 Banco de Dados e ORM                    | PostgreSQL                             | Banco de dados relacional robusto            |
| 📁 Banco de Dados e ORM                    | Drizzle ORM                            | ORM type-safe e schema-first                 |
| 🔒 Autenticação e Segurança                | JWT                                    | Autenticação stateless por token             |
| 🔒 Autenticação e Segurança                | bcrypt                                 | Criptografia de senhas com salt rounds       |
| ✅ Utilitários e Validação                 | Zod                                    | Validação de dados em runtime                |
| ✅ Utilitários e Validação                 | cuid2                                  | IDs únicos e seguros                         |
| 🐳 Infraestrutura e Dev                    | Docker / Docker Compose                | Containerização e orquestração               |
| ⚙️ Desenvolvimento                         | TSX                                    | Execução TypeScript em desenvolvimento       |
| ⚙️ Desenvolvimento                         | Drizzle Studio                         | Interface visual para o banco de dados       |
| 🌐 APIs Externas                           | PokeAPI + pokenode-ts                  | Fonte oficial de dados e sprites dos Pokémon |

## Funcionalidades

### 🔑 Autenticação
- Registro de usuários com validação de email único
- Login seguro com JWT
- Middleware de autenticação protegendo rotas privadas

### 📚 Gerenciamento de Pokédexes
- Criar Pokédex com nome e descrição opcional
- Listar Pokédexes do usuário autenticado
- Visualizar detalhes de uma Pokédex com todas as capturas

### 🎯 Gerenciamento de Capturas
- Adicionar Pokémon com apelido e anotações
- Prevenção de duplicatas na mesma Pokédex
- Remover capturas de uma Pokédex

## Como executar o projeto

### ⚠️ Pré-requisitos
- ✅ Node.js 18+
- ✅ Docker e Docker Compose
- ✅ PostgreSQL (via Docker ou local)

### ⚙️ Passos para Configuração e Execução
```bash
# 1. Clone o repositório
git clone https://github.com/julia16bit/pokedex-api.git
cd pokedex-api

# 2. Instale dependências
npm install

# 3. Suba o PostgreSQL
docker-compose up -d

# 4. Configure as variáveis de ambiente
cp .env.example .env
```
Exemplo .env:
```env
DATABASE_URL=postgresql://docker:docker@localhost:5432/pokedex
JWT_SECRET=chavesecreta
```
```bash
# 5. Configure banco de dados
npm run migrate
npm run seed

# 6. Execute o servidor
npm run dev
```
Servidor disponível em 📍 http://localhost:3333

## ⚡ Dados de Teste
Após rodar ```bun run seed```, você terá:
- 10 usuários de exemplo (senha padrão: senha123)
- 151 Pokémon da primeira geração com sprites e tipos, importados da PokéAPI
- 1 Pokédex para cada usuário (o primeiro usuário recebe 3)
- Entre 2 e 10 capturas por Pokédex, com chance de conter apelido (50%) e anotações (30%)
> 🚫 Capturas duplicadas são evitadas dentro da mesma Pokédex.

## Endpoints

### Autenticação e Usuários
> ⚠️ Todas as rotas protegidas exigem autenticação via JWT enviado no header ```Authorization: Bearer <token>```.

🔐 Criar Usuário
- Cria um novo usuário
```http
POST /users
Content-Type: application/json

{
  "name": "Ash Ketchum",
  "email": "ash@pallet.com",
  "password": "senha123"
}
```

🔓 Autenticar Usuário
- Autentica o usuário com email e senha, retorna JWT
```http
POST /sessions
Content-Type: application/json

{
  "email": "ash@pallet.com",
  "password": "senha123"
}
```
A resposta incluirá:
```json
{ "token": "jwt.token.aqui" }
```

### Pokédex
> 🔐 Requer autenticação. Todas as operações são vinculadas ao usuário logado.

| Método | Rota                                      | Descrição                                         |
| ------ | ----------------------------------------- | ------------------------------------------------- |
| GET    | `/pokedexes`                              | Lista todas as Pokédex do usuário                 |
| POST   | `/pokedexes`                              | Cria uma nova Pokédex                             |
| GET    | `/pokedexes/:pokedexId`                   | Obtém detalhes de uma Pokédex, incluindo capturas |
| POST   | `/pokedexes/:pokedexId/pokemons`          | Adiciona um Pokémon à Pokédex                     |
| DELETE | `/pokedexes/:pokedexId/pokemons/:entryId` | Remove uma captura da Pokédex                     |

📗 Criar Pokédex
```http
POST /pokedexes
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Pokédex de Kanto",
  "description": "Minha coleção da 1ª geração"
}
```

📥 Adicionar Pokémon à Pokédex
```http
POST /pokedexes/uuid-da-pokedex/pokemons
Authorization: Bearer <token>
Content-Type: application/json

{
  "pokemonId": "25",
  "nickname": "Pikachu",
  "notes": "Meu parceiro desde o início"
}
```

### Pokémons
> 🔓 Público. Os dados vêm diretamente da PokéAPI via pokenode-ts.

| Métodoㅤㅤㅤㅤㅤ | Rota           ㅤㅤㅤㅤㅤ | Descrição                    ㅤㅤㅤㅤㅤ           |
| --------------- | ------------------------ | ------------------------------------------------- |
| GET  ㅤㅤㅤㅤㅤ  | `/pokemons`    ㅤㅤㅤㅤㅤ | Lista os 151 Pokémon da 1ª geração    ㅤㅤㅤㅤㅤ  |
| GET ㅤㅤㅤㅤㅤ   | `/pokemons/:id` ㅤㅤㅤㅤㅤ| Obtém detalhes de um Pokémon específico ㅤㅤㅤㅤㅤ|

## Estrutura do Código
```bash
src/
├── db/
│   ├── schema/          # Definições das tabelas
│   ├── connection.ts    # Configuração Drizzle
│   └── seed.ts          # Dados de teste
├── http/
│   ├── routes/          # Endpoints da API
│   └── middleware/      # Autenticação JWT
├── server.ts            # Configuração Fastify
└── env.ts               # Validação de variáveis
```
