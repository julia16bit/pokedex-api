import type { FastifyInstance } from 'fastify'
import { auth } from '../middleware/auth' // Certifique-se de que o middleware é importado e usado
import { z } from 'zod'
import { db } from '../../db/connection'
import { pokedexes, pokedexEntries } from '../../db/schema'
import { and, eq } from 'drizzle-orm'

export async function pokedexesRoutes(app: FastifyInstance) {
  // Criar uma nova Pokédex
  app.post('/pokedexes', async (request, reply) => {
    const createPokedexBody = z.object({
      name: z.string(),
      description: z.string().optional(), // Adicionei a descrição para consistência com o schema
    })

    const { name, description } = createPokedexBody.parse(request.body)
    const userId = request.user.sub

    const result = await db
      .insert(pokedexes)
      .values({
        name,
        description,
        userId,
      })
      .returning({ pokedexId: pokedexes.id })

    return reply.status(201).send(result[0])
  })

  // Listar todas as Pokédex do usuário
  app.get('/pokedexes', async (request, reply) => {
    const userId = request.user.sub

    const userPokedexes = await db.query.pokedexes.findMany({
      where: eq(pokedexes.userId, userId),
    })

    return reply.status(200).send({ pokedexes: userPokedexes })
  })

  // Obter detalhes de uma Pokédex específica
  app.get('/pokedexes/:pokedexId', async (request, reply) => {
    const getPokedexParams = z.object({
      pokedexId: z.string(),
    })

    const { pokedexId } = getPokedexParams.parse(request.params)
    const userId = request.user.sub

    const pokedex = await db.query.pokedexes.findFirst({
      where: and(eq(pokedexes.id, pokedexId), eq(pokedexes.userId, userId)),
      with: {
        entries: {
          with: {
            pokemon: true,
          },
        },
      },
    })

    if (!pokedex) {
      return reply.status(404).send({ message: 'Pokedex not found.' })
    }

    return reply.status(200).send(pokedex)
  })

  // Adicionar um Pokémon a uma Pokédex
  app.post('/pokedexes/:pokedexId/pokemons', async (request, reply) => {
    const postPokemonParams = z.object({
      pokedexId: z.string(),
    })
    const createPokedexEntryBody = z.object({
      pokemonId: z.number(),
      nickname: z.string().optional(),
      notes: z.string().optional(),
    })

    const { pokedexId } = postPokemonParams.parse(request.params)
    const { pokemonId, nickname, notes } = createPokedexEntryBody.parse(
      request.body,
    )
    const userId = request.user.sub

    const pokedex = await db.query.pokedexes.findFirst({
      where: and(eq(pokedexes.id, pokedexId), eq(pokedexes.userId, userId)),
    })

    if (!pokedex) {
      return reply.status(404).send({ message: 'Pokedex not found or does not belong to user.' })
    }

    // Adição da verificação para evitar duplicidade
    const existingEntry = await db.query.pokedexEntries.findFirst({
      where: and(
        eq(pokedexEntries.pokedexId, pokedexId),
        eq(pokedexEntries.pokemonId, pokemonId)
      )
    })

    if (existingEntry) {
      return reply.status(409).send({ message: 'Pokemon already exists in this pokedex.' })
    }

    await db.insert(pokedexEntries).values({
      pokedexId,
      pokemonId,
      nickname,
      notes,
    })

    return reply.status(201).send()
  })

  // Remover um Pokémon de uma Pokédex
  app.delete('/pokedexes/:pokedexId/pokemons/:entryId', async (request, reply) => {
    const deletePokemonParams = z.object({
      pokedexId: z.string(),
      entryId: z.string(),
    })

    const { pokedexId, entryId } = deletePokemonParams.parse(request.params)
    const userId = request.user.sub

    const entry = await db.query.pokedexEntries.findFirst({
      where: and(eq(pokedexEntries.id, entryId), eq(pokedexEntries.pokedexId, pokedexId)),
      with: {
        pokedex: true,
      },
    })

    if (!entry || entry.pokedex.userId !== userId) {
      return reply.status(404).send({ message: 'Entry not found or you do not have permission to delete it.' })
    }

    await db.delete(pokedexEntries).where(eq(pokedexEntries.id, entryId))

    return reply.status(204).send()
  })
}