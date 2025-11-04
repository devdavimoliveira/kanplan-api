import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { UpdateClassUseCase } from '../use-cases/update-task'

export function makeUpdateTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const updateTaskUseCase = new UpdateClassUseCase(tasksRepository)

	return updateTaskUseCase
}
