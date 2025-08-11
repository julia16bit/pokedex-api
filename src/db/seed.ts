import 'dotenv/config';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import chalk from 'chalk';
import { PokemonClient } from 'pokenode-ts';
import { db } from './connection';
import { users, pokemons, pokedexes, pokedexEntries } from './schema';

// Constantes
const USER_COUNT = 10;
const POKEMON_TO_FETCH = 151;

// Funções de Seed
// Limpa o banco de dados.
// Apaga todos os registros das tabelas, respeitando a ordem de chaves estrangeiras.

async function resetDatabase() {
    console.log(chalk.yellowBright('Resetando banco de dados...'));
    await db.delete(pokedexEntries);
    await db.delete(pokedexes);
    await db.delete(pokemons);
    await db.delete(users);
    console.log(chalk.green('Banco de dados resetado com sucesso!'));
}

// Cria usuários aleatórios.
// Popula a tabela `users` com dados de teste.

async function seedUsers() {
    console.log(chalk.yellowBright(`Criando ${USER_COUNT} usuários...`));
    const passwordHash = await bcrypt.hash('senha123', 10);
    const newUsers = Array.from({ length: USER_COUNT }).map(() => ({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        passwordHash,
    }));
    const createdUsers = await db.insert(users).values(newUsers).returning();
    console.log(chalk.green(`${createdUsers.length} usuários criados!`));
    return createdUsers;
}

// Cria Pokémons.
// Busca dados na PokéAPI e popula a tabela `pokemons`.

async function seedPokemons() {
    console.log(chalk.yellowBright(`Buscando e criando ${POKEMON_TO_FETCH} pokémons...`));
    const api = new PokemonClient();
    const pokemonList = await api.listPokemons(0, POKEMON_TO_FETCH);
    const pokemonDetailsPromises = pokemonList.results.map(p => api.getPokemonByName(p.name));
    const pokemonDetails = await Promise.all(pokemonDetailsPromises);
    const newPokemons = pokemonDetails.map(p => ({
        id: p.id,
        name: p.name,
        spriteUrl: p.sprites.front_default ?? '',
        types: p.types.map(t => t.type.name),
    }));
    const createdPokemons = await db.insert(pokemons).values(newPokemons).returning();
    console.log(chalk.green(`${createdPokemons.length} pokémons criados!`));
    return createdPokemons;
}

// Cria Pokédexes e suas entradas.
// Cria múltiplas Pokédexes para um usuário e preenche com pokémons aleatórios.

async function seedPokedexes(
    createdUsers: (typeof users.$inferSelect)[],
    createdPokemons: (typeof pokemons.$inferSelect)[]
) {
    console.log(chalk.yellowBright('Populando as Pokédexes dos usuários...'));

    const pokedexesToCreate = createdUsers.flatMap((user, index) => {
        // O primeiro usuário terá 3 Pokédexes, os outros terão 1.
        const pokedexCount = index === 0 ? 3 : 1;
        const userPokedexes = [];

        for (let i = 0; i < pokedexCount; i++) {
            userPokedexes.push({
                userId: user.id,
                name: i === 0 ? `${user.name}'s Pokedex` : `Pokedex Alternativa ${i + 1} de ${user.name}`,
                description: faker.lorem.sentence(),
            });
        }
        return userPokedexes;
    });

    const createdPokedexes = await db.insert(pokedexes).values(pokedexesToCreate).returning();
    console.log(chalk.green(`${createdPokedexes.length} Pokédexes criadas!`));

    const allPokedexEntries = createdPokedexes.flatMap(pokedex => {
        const numberOfCaughtPokemons = faker.number.int({ min: 2, max: 10 });
        const entries: (typeof pokedexEntries.$inferInsert)[] = [];

        for (let i = 0; i < numberOfCaughtPokemons; i++) {
            const randomPokemon = faker.helpers.arrayElement(createdPokemons);
            if (entries.some(entry => entry.pokemonId === randomPokemon.id)) {
                continue;
            }
            entries.push({
                pokedexId: pokedex.id,
                pokemonId: randomPokemon.id,
                caughtAt: faker.date.past(),
                nickname: faker.helpers.maybe(() => faker.person.firstName(), { probability: 0.5 }),
                notes: faker.helpers.maybe(() => faker.lorem.sentence(), { probability: 0.3 }),
            });
        }
        return entries;
    });

    if (allPokedexEntries.length > 0) {
        await db.insert(pokedexEntries).values(allPokedexEntries);
    }
    console.log(chalk.green(`${allPokedexEntries.length} entradas na Pokédex criadas!`));
}

// Execução
// Função principal que orquestra o processo de seed.

async function main() {
    try {
        await resetDatabase();
        const [createdUsers, createdPokemons] = await Promise.all([
            seedUsers(),
            seedPokemons(),
        ]);
        if (createdUsers.length === 0 || createdPokemons.length === 0) {
            console.log(chalk.red('Não foi possível criar usuários ou pokémons. Abortando o seed.'));
            return;
        }
        await seedPokedexes(createdUsers, createdPokemons);
        console.log(chalk.greenBright.bold('\nBanco de dados populado com sucesso! 🎉'));
    } catch (error) {
        console.error(chalk.red('\nOcorreu um erro durante o processo de seed:'));
        console.error(error);
        process.exit(1);
    } finally {
        await process.exit();
    }
}

main();