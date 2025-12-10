import type { User } from 'better-auth'
import { getUserMembership, getUserPermissions } from '@/infra/auth/permissions'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { Board } from '../entities/board.entity'
import type { BoardsRepository } from '../repositories/boards-repository'

export class CreateBoardUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(
		data: CreateBoardDTO,
		user: User
	): Promise<Either<HttpException, Board>> {
		const membership = await getUserMembership({
			userId: user.id,
			organizationId: data.organizationId,
		})

		if (!membership) {
			return left(
				new ForbiddenException('Você não pertence a essa organização')
			)
		}

		const { cannot } = getUserPermissions({
			userId: user.id,
			role: membership.role,
		})

		if (cannot('create', 'Board')) {
			return left(
				new ForbiddenException('Você não tem permissão para criar um quadro')
			)
		}

		const result = await this.boardsRepository.create(data)

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
