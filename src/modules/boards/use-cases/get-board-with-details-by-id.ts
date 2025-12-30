import type { User } from 'better-auth'
import { getUserMembership } from '@/infra/auth/permissions'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { GetBoardWithDetailsByIdDTO } from '../dto/get-board-with-details-by-id.dto'
import type { BoardsRepository } from '../repositories/boards-repository'

export class GetBoardWithDetailsById {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(
		boardId: string,
		user: User
	): Promise<Either<HttpException, GetBoardWithDetailsByIdDTO>> {
		const result = await this.boardsRepository.getBoardWithDetailsById(boardId)

		if (result.isLeft()) {
			return left(result.value)
		}

		const board = result.value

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

		return right(board)
	}
}
