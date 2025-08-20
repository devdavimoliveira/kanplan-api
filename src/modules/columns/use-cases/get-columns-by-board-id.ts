import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { Column } from '../entities/column.entity'
import type { ColumnsRepository } from '../repositories/columns-repository'

export class GetColumnsByBoardIdUseCase {
	constructor(private columnsRepository: ColumnsRepository) {}

	async execute(boardId: string): Promise<Either<HttpException, Column[]>> {
		const [boardExists] = await db
			.select()
			.from(boards)
			.where(eq(boards.id, boardId))

		if (!boardExists) {
			return left(new NotFoundException('Quadro não encontrado'))
		}

		const result = await this.columnsRepository.getColumnsByBoardId(boardId)

		if (result.isLeft()) {
			return left(result.value)
		}

		return right(result.value)
	}
}
