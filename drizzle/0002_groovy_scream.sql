CREATE TABLE "pokedexes" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"user_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pokedex_entries" (
	"id" text PRIMARY KEY NOT NULL,
	"pokedex_id" text NOT NULL,
	"pokemon_id" integer NOT NULL,
	"nickname" text,
	"notes" text,
	"caught_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pokedexes" ADD CONSTRAINT "pokedexes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pokedex_entries" ADD CONSTRAINT "pokedex_entries_pokedex_id_pokedexes_id_fk" FOREIGN KEY ("pokedex_id") REFERENCES "public"."pokedexes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pokedex_entries" ADD CONSTRAINT "pokedex_entries_pokemon_id_pokemons_id_fk" FOREIGN KEY ("pokemon_id") REFERENCES "public"."pokemons"("id") ON DELETE no action ON UPDATE no action;