import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import type { ColumnsRepository } from '@/modules/columns/repositories/columns-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from '../repositories/tasks-repository'

export class AssignTaskUseCase {
	constructor(
		private tasksRepository: TasksRepository,
		private columnsRepository: ColumnsRepository,
		private boardsRepository: BoardsRepository
	) {}

	async execute(
		taskId: string,
		assignedBy: string | null,
		user: User
	): Promise<Either<HttpException, Task>> {
		const taskResult = await this.tasksRepository.getTaskById(taskId)

		if (taskResult.isLeft()) {
			return left(taskResult.value)
		}

		const task = taskResult.value

		if (!task) {
			return left(new NotFoundException('Tarefa não encontrada'))
		}

		const columnResult = await this.columnsRepository.getColumnById(
			task.columnId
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

		if (cannot('assign', 'Task')) {
			return left(
				new ForbiddenException('Você não tem permissão para atribuir a tarefa')
			)
		}

		const result = await this.tasksRepository.updateTask(taskId, {
			assignedBy, // to do: verificar se usuário existe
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
