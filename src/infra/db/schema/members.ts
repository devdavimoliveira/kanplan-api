import { relations } from 'drizzle-orm'
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { membersToBoards } from './members-to-boards'
import { organizations } from './organizations'
import { users } from './users'

export const members = pgTable('members', {
	id: text('id').primaryKey(),
	organizationId: text('organization_id')
		.notNull()
		.references(() => organizations.id, { onDelete: 'cascade' }),
	userId: text('user_id')
		.notNull()
		.references(() => users.id, { onDelete: 'cascade' }),
	role: text('role').default('member').notNull(),
	createdAt: timestamp('created_at').notNull(),
})

export const membersRelations = relations(members, ({ many }) => ({
	membersToBoards: many(membersToBoards),
}))
