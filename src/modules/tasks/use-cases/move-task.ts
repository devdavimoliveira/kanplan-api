import { type Either, left, right } from '@/shared/errors/either'

import type { HttpException } from '@/shared/errors/http-exception'
import type { MoveTaskDTO } from '../dto/move-task.dto'
import type { TasksRepository } from '../repositories/tasks-repository'

export class MoveTaskUseCase {
	constructor(private tasksRepository: TasksRepository) {}

	async execute(data: MoveTaskDTO): Promise<Either<HttpException, null>> {
		const { taskId, newColumnId, beforeTaskId, afterTaskId } = data

		const result = await this.tasksRepository.moveTask({
			taskId,
			newColumnId,
			beforeTaskId,
			afterTaskId,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
