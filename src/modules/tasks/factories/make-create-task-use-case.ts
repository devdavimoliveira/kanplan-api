import { DrizzleTasksRepository } from '../repositories/drizzle-tasks-repository'
import { CreateTaskUseCase } from '../use-cases/create-task'

export function makeCreateTaskUseCase() {
	const tasksRepository = new DrizzleTasksRepository()
	const createTaskUseCase = new CreateTaskUseCase(tasksRepository)

	return createTaskUseCase
}
