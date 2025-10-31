import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { RemoveTaskUseCase } from '../use-cases/remove-task'

export function makeRemoveTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const removeTaskUseCase = new RemoveTaskUseCase(tasksRepository)

	return removeTaskUseCase
}
