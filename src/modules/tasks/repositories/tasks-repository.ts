import type { Either } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { GetTaskByIdDTO } from '../dto/get-task-by-id.dto'
import type { MoveTaskDTO } from '../dto/move-task.dto'
import type { RemoveTaskDTO } from '../dto/remove-task.dto'
import type { UpdateTaskDTO } from '../dto/update-task.dto'
import type { Task } from '../entities/task.entity'

export interface TasksRepository {
	create(data: CreateTaskDTO): Promise<Either<HttpException, Task>>
	getTaskById(data: GetTaskByIdDTO): Promise<Either<HttpException, Task | null>>
	moveTask(data: MoveTaskDTO): Promise<Either<HttpException, null>>
	removeTask(data: RemoveTaskDTO): Promise<Either<HttpException, null>>
	updateTask(
		taskId: string,
		data: UpdateTaskDTO
	): Promise<Either<HttpException, Task | null>>
}
