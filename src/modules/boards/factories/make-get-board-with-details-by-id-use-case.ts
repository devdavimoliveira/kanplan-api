import { DrizzleBoardsRepository } from '../repositories/drizzle-boards-repository'
import { GetBoardWithDetailsById } from '../use-cases/get-board-with-details-by-id'

export function makeGetBoardWithDetailsByIdUseCase() {
	const boardsRepository = new DrizzleBoardsRepository()
	const getBoardWithDetailsByIdUseCase = new GetBoardWithDetailsById(
		boardsRepository
	)

	return getBoardWithDetailsByIdUseCase
}
