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
