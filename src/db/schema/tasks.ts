import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { columns } from './columns'

export const tasks = pgTable('tasks', {
	id: text('id').primaryKey(),
	description: text('description').notNull(),
	position: integer().notNull(),
	columnId: text('column_id')
		.notNull()
		.references(() => columns.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
})
