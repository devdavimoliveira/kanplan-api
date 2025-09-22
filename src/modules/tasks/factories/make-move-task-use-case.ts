import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { MoveTaskUseCase } from '../use-cases/move-task'

export function makeMoveTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const moveTaskUseCase = new MoveTaskUseCase(tasksRepository)

	return moveTaskUseCase
}
