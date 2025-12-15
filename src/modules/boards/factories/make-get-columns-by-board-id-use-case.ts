import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { GetColumnsByBoardIdUseCase } from '../use-cases/get-columns-by-board-id'

export function makeGetColumnsByBoardIdUseCase() {
	const columnsRepository = new DrizzleColumnsRepository()
	const getColumnsByBoardIdUseCase = new GetColumnsByBoardIdUseCase(
		columnsRepository
	)

	return getColumnsByBoardIdUseCase
}
