import { numeric, pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { columns } from './columns'
import { users } from './users'

export const tasks = pgTable('tasks', {
	id: text('id').primaryKey(),
	description: text('description').notNull(),
	position: numeric().notNull(),
	markingColor: text('marking_color'),
	columnId: text('column_id')
		.notNull()
		.references(() => columns.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
	createdBy: text('created_by')
		.notNull()
		.references(() => users.id, { onDelete: 'set null' }),
	assignedBy: text('assigned_by').references(() => users.id, {
		onDelete: 'set null',
	}),
})

export const tasksInsertSchema = createInsertSchema(tasks, {
	id: schema => schema.optional(),
})
export const tasksSelectSchema = createSelectSchema(tasks)
