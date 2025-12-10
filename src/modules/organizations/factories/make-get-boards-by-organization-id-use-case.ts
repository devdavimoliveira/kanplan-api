import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { GetBoardsByOrganizationIdUseCase } from '../use-cases/get-boards-by-organization-id'

export function makeGetBoardsByOrganizationIdUseCase() {
	const boardsRepository = new DrizzleBoardsRepository()
	const getBoardsByOrganizationIdUseCase = new GetBoardsByOrganizationIdUseCase(
		boardsRepository
	)

	return getBoardsByOrganizationIdUseCase
}
