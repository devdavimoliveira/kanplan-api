import { DrizzleBoardsRepository } from '../repositories/drizzle-boards-repository'
import { CreateBoardUseCase } from '../use-cases/create-board.use-case'

export function makeCreateBoardUseCase() {
	const boardsRepository = new DrizzleBoardsRepository()
	const createBoardUseCase = new CreateBoardUseCase(boardsRepository)

	return createBoardUseCase
}
