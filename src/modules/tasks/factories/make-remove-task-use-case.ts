import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { RemoveTaskUseCase } from '../use-cases/remove-task'

export function makeRemoveTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()

	const removeTaskUseCase = new RemoveTaskUseCase(
		tasksRepository,
		columnsRepository,
		boardsRepository
	)

	return removeTaskUseCase
}
