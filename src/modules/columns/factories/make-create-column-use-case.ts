import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '../repositories/drizzle-columns-repository'
import { CreateColumnUseCase } from '../use-cases/create-column'

export function makeCreateColumnUseCase() {
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()

	const createColumnUseCase = new CreateColumnUseCase(
		columnsRepository,
		boardsRepository
	)

	return createColumnUseCase
}
