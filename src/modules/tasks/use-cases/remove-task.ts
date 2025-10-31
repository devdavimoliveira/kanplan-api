import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { RemoveTaskDTO } from '../dto/remove-task.dto'
import type { TasksRepository } from '../repositories/tasks-repository'

export class RemoveTaskUseCase {
	constructor(private tasksRepository: TasksRepository) {}

	async execute(data: RemoveTaskDTO): Promise<Either<HttpException, null>> {
		const { taskId } = data

		const result = await this.tasksRepository.removeTask({ taskId })

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
