import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from '../repositories/tasks-repository'

export class CreateTaskUseCase {
	constructor(private tasksRepository: TasksRepository) {}

	async execute(data: CreateTaskDTO): Promise<Either<HttpException, Task>> {
		const { id, description, position, markingColor, columnId } = data

		const result = await this.tasksRepository.create({
			id,
			description,
			position,
			markingColor,
			columnId,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
