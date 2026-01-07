import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { AssignTaskUseCase } from '../use-cases/assign-task'

export function makeAssignTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()

	const assignTaskUseCase = new AssignTaskUseCase(
		tasksRepository,
		columnsRepository,
		boardsRepository
	)

	return assignTaskUseCase
}
