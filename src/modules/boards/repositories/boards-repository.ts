import type { CreateBoardDTO } from '../dto/create-board.dto'
import type { Board } from '../entities/board.entity'

export interface BoardsRepository {
	create(data: CreateBoardDTO): Promise<Board>
	getBoardsByOrganizationId(organizationId: string): Promise<Board[]>
}
