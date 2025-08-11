import * as users from './users'
import * as pokemons from './pokemons'
import * as pokedexes from './pokedexes'
import * as pokedexEntries from './pokedex-entries'

// Unifica todos os schemas e relações em um único objeto.
// É ISSO que permite o Drizzle criar a API `db.query`.
const schema = {
  ...users,
  ...pokemons,
  ...pokedexes,
  ...pokedexEntries,
}

export default schema

// Exporta as definições das tabelas para uso em inserts e queries.
export * from './users'
export * from './pokemons'
export * from './pokedexes'
export * from './pokedex-entries'