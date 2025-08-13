import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { organizations } from './organizations'

export const boards = pgTable('boards', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	organizationId: text('organization_id')
		.notNull()
		.references(() => organizations.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
})
