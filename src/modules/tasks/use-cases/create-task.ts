import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import type { ColumnsRepository } from '@/modules/columns/repositories/columns-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { CreateTaskDTO } from '../dto/create-task.dto'
import type { Task } from '../entities/task.entity'
import type { TasksRepository } from '../repositories/tasks-repository'

export class CreateTaskUseCase {
	constructor(
		private tasksRepository: TasksRepository,
		private columnsRepository: ColumnsRepository,
		private boardsRepository: BoardsRepository
	) {}

	async execute(
		data: CreateTaskDTO,
		user: User
	): Promise<Either<HttpException, Task>> {
		const { id, description, position, markingColor, columnId, createdBy } =
			data

		const columnExists = await this.columnsRepository.getColumnById(columnId)

		if (columnExists.isLeft()) {
			return left(columnExists.value)
		}

		const column = columnExists.value

		const boardExists = await this.boardsRepository.getBoardById(column.boardId)

		if (boardExists.isLeft()) {
			return left(boardExists.value)
		}

		const board = boardExists.value

		if (!board) {
			return left(new NotFoundException('Quadro não encontrado'))
		}

		const membership = await getUserMembership({
			userId: user.id,
			organizationId: board.organizationId,
		})

		if (!membership) {
			return left(
				new ForbiddenException('Você não pertence a organização do quadro')
			)
		}

		const { cannot } = getUserPermissions({
			userId: membership.userId,
			role: membership.role,
		})

		if (cannot('create', 'Task')) {
			return left(
				new ForbiddenException('Você não tem permissão para criar uma tarefa')
			)
		}

		const result = await this.tasksRepository.create({
			id,
			description,
			position,
			markingColor,
			columnId,
			createdBy,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
