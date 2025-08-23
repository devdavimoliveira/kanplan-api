import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { organizations } from './organizations'

export const boards = pgTable('boards', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	highlightColor: text('highlight_color').notNull(),
	organizationId: text('organization_id')
		.notNull()
		.references(() => organizations.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
})

export const boardsInsertSchema = createInsertSchema(boards, {
	id: schema => schema.optional(),
})
export const boardsSelectSchema = createSelectSchema(boards)
