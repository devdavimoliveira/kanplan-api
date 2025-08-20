import type { Either } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { Task } from '../entities/task.entity'

export interface TasksRepository {
	create(data: CreateTaskDTO): Promise<Either<HttpException, Task>>
}
