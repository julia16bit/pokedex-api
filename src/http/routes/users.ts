import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { db } from '../../db/connection'
import { users } from '../../db/schema'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcrypt'

export async function authRoutes(app: FastifyInstance) {
  // User creation
  app.post('/users', async (request, reply) => {
    const createUserBody = z.object({
      name: z.string(),
      email: z.string().email(),
      password: z.string().min(6),
    })

    const { name, email, password } = createUserBody.parse(request.body)

    const userWithSameEmail = await db.query.users.findFirst({
      where: eq(users.email, email),
    })

    if (userWithSameEmail) {
      return reply.status(409).send({ message: 'User with same e-mail already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 8)

    await db.insert(users).values({
      name,
      email,
      passwordHash,
    })

    return reply.status(201).send()
  })

  // Authentication
  app.post('/sessions', async (request, reply) => {
    const createSessionBody = z.object({
      email: z.string().email(),
      password: z.string(),
    })

    const { email, password } = createSessionBody.parse(request.body)

    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    })

    if (!user) {
      return reply.status(401).send({ message: 'Invalid credentials.' })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash)

    if (!isPasswordCorrect) {
      return reply.status(401).send({ message: 'Invalid credentials.' })
    }

    const token = await reply.jwtSign({ sub: user.id })

    return reply.status(200).send({ token })
  })
}