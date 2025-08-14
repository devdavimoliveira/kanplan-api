import { desc, eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { BoardsRepository } from './boards-repository'

export class DrizzleBoardsRepository implements BoardsRepository {
	async create(data: CreateBoardDTO) {
		const result = await db.insert(boards).values(data).returning()

		return result[0]
	}

	async getBoardsByOrganizationId(organizationId: string) {
		const result = await db
			.select()
			.from(boards)
			.where(eq(boards.organizationId, organizationId))
			.orderBy(desc(boards.createdAt))

		return result
	}
}
