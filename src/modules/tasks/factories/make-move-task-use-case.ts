import { DrizzleBoardsRepository } from '@/modules/boards/repositories/drizzle-boards-repository'
import { DrizzleColumnsRepository } from '@/modules/columns/repositories/drizzle-columns-repository'
import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { MoveTaskUseCase } from '../use-cases/move-task'

export function makeMoveTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const columnsRepository = new DrizzleColumnsRepository()
	const boardsRepository = new DrizzleBoardsRepository()

	const moveTaskUseCase = new MoveTaskUseCase(
		tasksRepository,
		columnsRepository,
		boardsRepository
	)

	return moveTaskUseCase
}
