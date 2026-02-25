import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import type { ColumnsRepository } from '@/modules/columns/repositories/columns-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { MoveTaskDTO } from '../dto/move-task.dto'
import type { TasksRepository } from '../repositories/tasks-repository'

export class MoveTaskUseCase {
	constructor(
		private tasksRepository: TasksRepository,
		private columnsRepository: ColumnsRepository,
		private boardsRepository: BoardsRepository
	) {}

	async execute(
		data: MoveTaskDTO,
		user: User
	): Promise<Either<HttpException, null>> {
		const { taskId, targetColumnId, aboveTaskId, belowTaskId } = data

		const movedTaskResult = await this.tasksRepository.getTaskById(taskId)

		if (movedTaskResult.isLeft()) {
			return left(movedTaskResult.value)
		}

		const movedTask = movedTaskResult.value

		if (!movedTask) {
			return left(new NotFoundException('Tarefa não encontrada'))
		}

		const columnResult = await this.columnsRepository.getColumnById(
			movedTask.columnId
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

		if (cannot('update', 'Task')) {
			return left(
				new ForbiddenException('Você não tem permissão para mover a tarefa')
			)
		}

		const result = await this.tasksRepository.moveTask({
			taskId,
			targetColumnId,
			aboveTaskId,
			belowTaskId,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
