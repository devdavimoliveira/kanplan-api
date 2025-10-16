CREATE TYPE "public"."board_member_role" AS ENUM('OWNER', 'ADMIN', 'MEMBER');--> statement-breakpoint
CREATE TABLE "members_to_boards" (
	"member_id" text NOT NULL,
	"board_id" text NOT NULL,
	"role" "board_member_role" DEFAULT 'MEMBER' NOT NULL,
	CONSTRAINT "members_to_boards_member_id_board_id_pk" PRIMARY KEY("member_id","board_id")
);
--> statement-breakpoint
ALTER TABLE "members_to_boards" ADD CONSTRAINT "members_to_boards_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "members_to_boards" ADD CONSTRAINT "members_to_boards_board_id_boards_id_fk" FOREIGN KEY ("board_id") REFERENCES "public"."boards"("id") ON DELETE cascade ON UPDATE no action;