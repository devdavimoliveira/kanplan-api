import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { CreateColumnDTO } from '../dto/create-column.dto'
import type { Column } from '../entities/column.entity'
import type { ColumnsRepository } from '../repositories/columns-repository'

export class CreateColumnUseCase {
	constructor(
		private columnsRepository: ColumnsRepository,
		private boardsRepository: BoardsRepository
	) {}

	async execute(
		data: CreateColumnDTO,
		user: User
	): Promise<Either<HttpException, Column>> {
		const { id, title, position, boardId, createdAt } = data

		const boardResult = await this.boardsRepository.getBoardById(boardId)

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
			return left(new ForbiddenException('Você não é membro da organização'))
		}

		const { cannot } = getUserPermissions({
			userId: user.id,
			role: membership.role,
		})

		if (cannot('create', 'Column')) {
			return left(
				new ForbiddenException('Você não tem permissão para criar uma coluna')
			)
		}

		const result = await this.columnsRepository.create({
			id,
			title,
			position,
			boardId,
			createdAt,
		})

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
