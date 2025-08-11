import { pgTable, text } from 'drizzle-orm/pg-core'
import { createId } from '@paralleldrive/cuid2'
import { users } from './users'
import { relations } from 'drizzle-orm'
import { pokedexEntries } from './pokedex-entries'

export const pokedexes = pgTable('pokedexes', {
  id: text('id').$defaultFn(() => createId()).primaryKey(),
  name: text('name').notNull(),
  description: text('description'), 
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
})

// Relações: Uma pokédex pertence a 1 usuário e tem muitas entradas.
export const pokedexesRelations = relations(pokedexes, ({ one, many }) => ({
  user: one(users, {
    fields: [pokedexes.userId],
    references: [users.id],
  }),
  entries: many(pokedexEntries),
}))