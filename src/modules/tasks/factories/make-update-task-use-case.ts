import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { UpdateTaskUseCase } from '../use-cases/update-task'

export function makeUpdateTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()

	const updateTaskUseCase = new UpdateTaskUseCase(
		tasksRepository,
		columnsRepository,
		boardsRepository
	)

	return updateTaskUseCase
}
