import type { Either } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { GetBoardWithDetailsByIdDTO } from '../dto/get-board-with-details-by-id.dto'
import type { Board } from '../entities/board.entity'

export interface BoardsRepository {
	create(data: CreateBoardDTO): Promise<Either<HttpException, Board>>
	getBoardsByOrganizationId(
		organizationId: string
	): Promise<Either<HttpException, Board[]>>
	getBoardWithDetailsById(
		boardId: string
	): Promise<Either<HttpException, GetBoardWithDetailsByIdDTO | null>>
	getBoardById(boardId: string): Promise<Either<HttpException, Board | null>>
}
