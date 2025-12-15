import type { User } from 'better-auth'
import { eq } from 'drizzle-orm'
import { getUserMembership } from '@/infra/auth/permissions'
import { db } from '@/infra/db'
import { boards } from '@/infra/db/schema/boards'
import type { Column } from '@/modules/columns/entities/column.entity'
import type { ColumnsRepository } from '@/modules/columns/repositories/columns-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { ForbiddenException } from '@/shared/errors/forbidden-exception'
import type { HttpException } from '@/shared/errors/http-exception'
import { NotFoundException } from '@/shared/errors/not-found-exception'

export class GetColumnsByBoardIdUseCase {
	constructor(private columnsRepository: ColumnsRepository) {}

	async execute(
		boardId: string,
		user: User
	): Promise<Either<HttpException, Column[]>> {
		const [boardExists] = await db
			.select()
			.from(boards)
			.where(eq(boards.id, boardId))

		const membership = await getUserMembership({
			userId: user.id,
			organizationId: boardExists.organizationId,
		})

		if (!membership) {
			return left(
				new ForbiddenException('Você não pertence a organização do quadro')
			)
		}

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
