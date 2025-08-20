import { DrizzleColumnsRepository } from '../repositories/drizzle-columns-repository'
import { CreateColumnUseCase } from '../use-cases/create-column-use-case'

export function makeCreateColumnUseCase() {
	const columnsRepository = new DrizzleColumnsRepository()
	const createColumnUseCase = new CreateColumnUseCase(columnsRepository)

	return createColumnUseCase
}
