import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { organizations } from '@/infra/db/schema/organizations'
import type { Board } from '@/modules/boards/entities/board.entity'
import type { BoardsRepository } from '@/modules/boards/repositories/boards-repository'
import { type Either, left, right } from '@/shared/errors/either'
import { NotFoundException } from '@/shared/errors/not-found-exception'

export class GetBoardsByOrganizationIdUseCase {
	constructor(private boardsRepository: BoardsRepository) {}

	async execute(
		organizationId: string
	): Promise<Either<NotFoundException, Board[]>> {
		const organizationExists = await db
			.select()
			.from(organizations)
			.where(eq(organizations.id, organizationId))

		if (!organizationExists.length) {
			return left(new NotFoundException('Organização não encontrada'))
		}

		const boards =
			await this.boardsRepository.getBoardsByOrganizationId(organizationId)

		if (boards.isLeft()) {
			return left(boards.value)
		}

		return right(boards.value)
	}
}
