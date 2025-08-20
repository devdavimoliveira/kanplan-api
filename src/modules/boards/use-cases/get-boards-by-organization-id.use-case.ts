import { eq } from 'drizzle-orm'
import { db } from '@/infra/db'
import { organizations } from '@/infra/db/schema/organizations'
import { type Either, left, right } from '@/shared/errors/either'
import { NotFoundException } from '@/shared/errors/not-found-exception'
import type { Board } from '../entities/board.entity'
import type { BoardsRepository } from '../repositories/boards-repository'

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
