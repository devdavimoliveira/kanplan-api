import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { CreateTaskUseCase } from '../use-cases/create-task'

export function makeCreateTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()
	const createTaskUseCase = new CreateTaskUseCase(
		tasksRepository,
		columnsRepository,
		boardsRepository
	)

	return createTaskUseCase
}
