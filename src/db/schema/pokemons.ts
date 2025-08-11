import { pgTable, text, integer, timestamp } from 'drizzle-orm/pg-core'

export const pokemons = pgTable('pokemons', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  spriteUrl: text('sprite_url').notNull(),
  types: text('types').array().notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})