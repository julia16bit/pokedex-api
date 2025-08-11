CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "pokemons" (
	"id" integer PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"sprite_url" text NOT NULL,
	"types" text[] NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_pokedex" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"pokemon_id" integer NOT NULL,
	"caught_at" timestamp DEFAULT now() NOT NULL,
	"nickname" text,
	"notes" text
);
--> statement-breakpoint
ALTER TABLE "user_pokedex" ADD CONSTRAINT "user_pokedex_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_pokedex" ADD CONSTRAINT "user_pokedex_pokemon_id_pokemons_id_fk" FOREIGN KEY ("pokemon_id") REFERENCES "public"."pokemons"("id") ON DELETE no action ON UPDATE no action;