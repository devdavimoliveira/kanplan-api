import type { Either } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateColumnDTO } from '../dto/create-column.dto'
import type { Column } from '../entities/column.entity'

export interface ColumnsRepository {
	create(data: CreateColumnDTO): Promise<Either<HttpException, Column>>
	getColumnById(columnId: string): Promise<Either<HttpException, Column>>
	getColumnsByBoardId(boardId: string): Promise<Either<HttpException, Column[]>>
}
