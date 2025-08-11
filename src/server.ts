import dotenv from 'dotenv';
import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import { authRoutes } from './http/routes/users';
import { pokedexesRoutes } from './http/routes/pokedexes'; 

dotenv.config();

const app = Fastify();

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET!,
})

app.register(authRoutes);
app.register(pokedexesRoutes);

app.listen({ port: 3333 }, () => {
  console.log('🔥 HTTP server running on http://localhost:3333');
});