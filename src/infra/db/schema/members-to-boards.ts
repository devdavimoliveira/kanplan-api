import { relations } from 'drizzle-orm'
import { pgEnum, pgTable, primaryKey, text } from 'drizzle-orm/pg-core'
import { boards } from './boards'
import { members } from './members'

export const boardMemberRoleEnum = pgEnum('board_member_role', [
	'OWNER',
	'ADMIN',
	'MEMBER',
])

export const membersToBoards = pgTable(
	'members_to_boards',
	{
		memberId: text('member_id')
			.notNull()
			.references(() => members.id, { onDelete: 'cascade' }),
		boardId: text('board_id')
			.notNull()
			.references(() => boards.id, { onDelete: 'cascade' }),
		role: boardMemberRoleEnum('role').default('MEMBER').notNull(),
	},
	t => [primaryKey({ columns: [t.memberId, t.boardId] })]
)

export const membersToBoardsRelations = relations(
	membersToBoards,
	({ one }) => ({
		members: one(members, {
			fields: [membersToBoards.memberId],
			references: [members.id],
		}),
		boards: one(boards, {
			fields: [membersToBoards.boardId],
			references: [boards.id],
		}),
	})
)
