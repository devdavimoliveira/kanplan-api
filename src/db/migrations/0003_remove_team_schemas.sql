DROP TABLE "team_members" CASCADE;--> statement-breakpoint
DROP TABLE "teams" CASCADE;--> statement-breakpoint
ALTER TABLE "invitations" DROP COLUMN "team_id";--> statement-breakpoint
ALTER TABLE "sessions" DROP COLUMN "active_team_id";