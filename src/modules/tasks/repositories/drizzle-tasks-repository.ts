import { DrizzleQueryError, eq, sql } from 'drizzle-orm'
import { DatabaseError } from 'pg'
import { db } from '@/infra/db'
import { tasks } from '@/infra/db/schema/tasks'
import { ConflictException } from '@/shared/errors/conflict-exception'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { InternalDatabaseErrorException } from '@/shared/errors/internal-database-error-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { GetTaskByIdDTO } from '../dto/get-task-by-id.dto'
import type { MoveTaskDTO } from '../dto/move-task.dto'
import type { RemoveTaskDTO } from '../dto/remove-task.dto'
import type { UpdateTaskDTO } from '../dto/update-task.dto'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from './tasks-repository'

export class DrizzleTasksRepository implements TasksRepository {
	async create(data: CreateTaskDTO): Promise<Either<HttpException, Task>> {
		try {
			const [result] = await db
				.insert(tasks)
				.values({ ...data, position: data.position.toString() })
				.returning()

			return right(result)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					if (error.cause.code === '23505') {
						return left(new ConflictException(error.cause.message))
					}
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async getTaskById({
		taskId,
	}: GetTaskByIdDTO): Promise<Either<HttpException, Task | null>> {
		try {
			const [result] = await db.select().from(tasks).where(eq(tasks.id, taskId))

			return right(result ?? null)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async moveTask(data: MoveTaskDTO): Promise<Either<HttpException, null>> {
		const { taskId, newColumnId, beforeTaskId, afterTaskId } = data

		try {
			await db.execute(sql`
				SELECT move_task(${taskId}, ${newColumnId}, ${beforeTaskId}, ${afterTaskId});	
			`)

			return right(null)
		} catch {
			return left(new InternalDatabaseErrorException())
		}
	}

	async removeTask(data: RemoveTaskDTO): Promise<Either<HttpException, null>> {
		const { taskId } = data

		try {
			await db.delete(tasks).where(eq(tasks.id, taskId))

			return right(null)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}

	async updateTask(
		taskId: string,
		data: UpdateTaskDTO
	): Promise<Either<HttpException, Task | null>> {
		const { description, position, markingColor, columnId } = data

		try {
			const [result] = await db
				.update(tasks)
				.set({
					description,
					position: position?.toString(),
					markingColor,
					columnId,
				})
				.where(eq(tasks.id, taskId))
				.returning()

			if (!result) {
				return right(null)
			}

			return right(result)
		} catch (error) {
			if (error instanceof DrizzleQueryError) {
				if (error.cause instanceof DatabaseError) {
					return left(new InternalDatabaseErrorException(error.cause.message))
				}
			}

			return left(new InternalDatabaseErrorException())
		}
	}
}
