import { pgTable, text, integer, timestamp } from 'drizzle-orm/pg-core'
import { createId } from '@paralleldrive/cuid2'
import { pokedexes } from './pokedexes'
import { pokemons } from './pokemons'
import { relations } from 'drizzle-orm'

export const pokedexEntries = pgTable('pokedex_entries', {
  id: text('id').$defaultFn(() => createId()).primaryKey(),
  pokedexId: text('pokedex_id').notNull().references(() => pokedexes.id, { onDelete: 'cascade' }),
  pokemonId: integer('pokemon_id').notNull().references(() => pokemons.id),
  nickname: text('nickname'),
  notes: text('notes'),
  caughtAt: timestamp('caught_at').notNull().defaultNow(),
})

// Relações: Uma entrada pertence a 1 pokédex e se refere a 1 pokemon.
export const pokedexEntriesRelations = relations(pokedexEntries, ({ one }) => ({
  pokedex: one(pokedexes, {
    fields: [pokedexEntries.pokedexId],
    references: [pokedexes.id],
  }),
  pokemon: one(pokemons, {
    fields: [pokedexEntries.pokemonId],
    references: [pokemons.id],
  }),
}))