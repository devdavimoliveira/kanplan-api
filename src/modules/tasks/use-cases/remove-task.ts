import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import type { ColumnsRepository } from '@/modules/columns/repositories/columns-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { RemoveTaskDTO } from '../dto/remove-task.dto'
import type { TasksRepository } from '../repositories/tasks-repository'

export class RemoveTaskUseCase {
	constructor(
		private tasksRepository: TasksRepository,
		private columnsRepository: ColumnsRepository,
		private boardsRepository: BoardsRepository
	) {}

	async execute(
		data: RemoveTaskDTO,
		user: User
	): Promise<Either<HttpException, null>> {
		const { taskId } = data

		const removedTaskResult = await this.tasksRepository.getTaskById(taskId)

		if (removedTaskResult.isLeft()) {
			return left(removedTaskResult.value)
		}

		const removedTask = removedTaskResult.value

		if (!removedTask) {
			return left(new NotFoundException('Tarefa não encontrada'))
		}

		const columnResult = await this.columnsRepository.getColumnById(
			removedTask.columnId
		)

		if (columnResult.isLeft()) {
			return left(columnResult.value)
		}

		const column = columnResult.value

		const boardResult = await this.boardsRepository.getBoardById(column.boardId)

		if (boardResult.isLeft()) {
			return left(boardResult.value)
		}

		const board = boardResult.value

		if (!board) {
			return left(new NotFoundException('Quadro não encontrado'))
		}

		const membership = await getUserMembership({
			userId: user.id,
			organizationId: board.organizationId,
		})

		if (!membership) {
			return left(
				new ForbiddenException('Você não pertence a organização da tarefa')
			)
		}

		const { cannot } = getUserPermissions({
			userId: membership.userId,
			role: membership.role,
		})

		if (cannot('delete', 'Task')) {
			return left(
				new ForbiddenException('Você não tem permissão para remover a tarefa')
			)
		}

		const result = await this.tasksRepository.removeTask({ taskId })

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
