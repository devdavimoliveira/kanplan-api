import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { UpdateTaskDTO } from '../dto/update-task.dto'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from '../repositories/tasks-repository'

export class UpdateClassUseCase {
	constructor(private tasksRepository: TasksRepository) {}

	async execute(
		taskId: string,
		data: UpdateTaskDTO
	): Promise<Either<HttpException, Task>> {
		const { description, position, markingColor, columnId } = data

		const result = await this.tasksRepository.updateTask(taskId, {
			description,
			position,
			markingColor,
			columnId,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		if (result.value === null) {
			return left(new NotFoundException('Tarefa não encontrada'))
		}

		return right(result.value)
	}
}
