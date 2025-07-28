import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { users } from './users'

export const teamMembers = pgTable('team_members', {
	id: text('id').primaryKey(),
	teamId: text('team_id').notNull(),
	userId: text('user_id')
		.notNull()
		.references(() => users.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at'),
})
