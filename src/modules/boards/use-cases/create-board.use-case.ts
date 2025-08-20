import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { Board } from '../entities/board.entity'
import type { BoardsRepository } from '../repositories/boards-repository'

export class CreateBoardUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(data: CreateBoardDTO): Promise<Either<HttpException, Board>> {
		const result = await this.boardsRepository.create(data)

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
