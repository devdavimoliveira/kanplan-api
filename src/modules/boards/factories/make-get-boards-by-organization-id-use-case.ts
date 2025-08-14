import { DrizzleBoardsRepository } from '../repositories/drizzle-boards-repository'
import { GetBoardsByOrganizationIdUseCase } from '../use-cases/get-boards-by-organization-id.use-case'

export function makeGetBoardsByOrganizationIdUseCase() {
	const boardsRepository = new DrizzleBoardsRepository()
	const getBoardsByOrganizationIdUseCase = new GetBoardsByOrganizationIdUseCase(
		boardsRepository
	)

	return getBoardsByOrganizationIdUseCase
}
