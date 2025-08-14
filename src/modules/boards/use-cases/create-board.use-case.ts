import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { BoardsRepository } from '../repositories/boards-repository'

export class CreateBoardUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(data: CreateBoardDTO) {
		const board = await this.boardsRepository.create(data)

		return board
	}
}
