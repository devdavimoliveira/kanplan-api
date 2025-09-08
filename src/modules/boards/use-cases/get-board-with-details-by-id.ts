import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { GetBoardWithDetailsByIdDTO } from '../dto/get-board-with-details-by-id.dto'
import type { BoardsRepository } from '../repositories/boards-repository'

export class GetBoardWithDetailsById {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(
		boardId: string
	): Promise<Either<HttpException, GetBoardWithDetailsByIdDTO>> {
		const result = await this.boardsRepository.getBoardWithDetailsById(boardId)

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
