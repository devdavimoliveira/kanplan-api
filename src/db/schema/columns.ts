import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { boards } from './boards'

export const columns = pgTable('columns', {
	id: text('id').primaryKey(),
	title: text('title').notNull(),
	position: integer().notNull(),
	boardId: text('board_id')
		.notNull()
		.references(() => boards.id, { onDelete: 'cascade' }),
	createdAt: timestamp('created_at').$defaultFn(() => new Date()),
})
