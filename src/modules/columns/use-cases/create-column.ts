import { type Either, left, right } from '@/shared/errors/either'
import type { HttpException } from '@/shared/errors/http-exception'
import type { CreateColumnDTO } from '../dto/create-column.dto'
import type { Column } from '../entities/column.entity'
import type { ColumnsRepository } from '../repositories/columns-repository'

export class CreateColumnUseCase {
	constructor(private columnsRepository: ColumnsRepository) {}

	async execute(data: CreateColumnDTO): Promise<Either<HttpException, Column>> {
		const { id, title, position, boardId, createdAt } = data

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
