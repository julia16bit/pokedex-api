import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'

// Módulo de decoração para adicionar o objeto do usuário na requisição
declare module 'fastify' {
  interface FastifyRequest {
    user: {
      sub: string
    }
  }
}

async function authPlugin(app: FastifyInstance) {
  // O hook 'onRequest' executa antes de qualquer rota
  app.addHook('onRequest', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      // Tenta verificar o token JWT do cabeçalho de autorização
      await request.jwtVerify()
    } catch (err) {
      // Se a verificação falhar, envia um erro 401
      reply.status(401).send({ message: 'Unauthorized.' })
    }
  })
}

export const auth = fp(authPlugin)