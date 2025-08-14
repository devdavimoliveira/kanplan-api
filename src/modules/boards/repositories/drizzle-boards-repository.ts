import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { BoardsRepository } from './boards-repository'

export class DrizzleBoardsRepository implements BoardsRepository {
	async create(data: CreateBoardDTO) {
		const result = await db.insert(boards).values(data).returning()

		return result[0]
	}
}
