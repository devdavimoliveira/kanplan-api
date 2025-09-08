import { numeric, pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { boards } from './boards'

export const columns = pgTable('columns', {
	id: text('id').primaryKey(),
	title: text('title').notNull(),
	position: numeric().notNull().unique(),
	boardId: text('board_id')
		.notNull()
		.references(() => boards.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
})

export const columnsInsertSchema = createInsertSchema(columns, {
	id: schema => schema.optional(),
})
export const columnsSelectSchema = createSelectSchema(columns)
