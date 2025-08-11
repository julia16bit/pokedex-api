ALTER TABLE "user_pokedex" DROP CONSTRAINT "user_pokedex_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "user_pokedex" ADD CONSTRAINT "user_pokedex_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;